-- 1. Criar enum para tipos de transação
CREATE TYPE transaction_type AS ENUM ('purchase', 'bonus', 'analysis', 'refund');

-- 2. Criar tabela profiles
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  coins_balance INTEGER DEFAULT 3 NOT NULL CHECK (coins_balance >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Criar tabela analysis_history
CREATE TABLE analysis_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  screenshot_url TEXT NOT NULL,
  overall_score INTEGER NOT NULL CHECK (overall_score >= 0 AND overall_score <= 100),
  analysis_data JSONB NOT NULL,
  coins_spent INTEGER DEFAULT 1 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Criar tabela coins_transactions
CREATE TABLE coins_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  amount INTEGER NOT NULL,
  transaction_type transaction_type NOT NULL,
  description TEXT,
  related_analysis_id UUID REFERENCES analysis_history(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Criar tabela coin_packages
CREATE TABLE coin_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  coins_amount INTEGER NOT NULL CHECK (coins_amount > 0),
  price_brl DECIMAL(10,2) NOT NULL CHECK (price_brl >= 0),
  discount_percentage INTEGER DEFAULT 0 CHECK (discount_percentage >= 0 AND discount_percentage <= 100),
  is_active BOOLEAN DEFAULT TRUE,
  order_position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Criar trigger para criar profile automaticamente
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, full_name, coins_balance)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', SPLIT_PART(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'full_name',
    3
  );
  
  -- Registrar transação de bônus inicial
  INSERT INTO public.coins_transactions (user_id, amount, transaction_type, description)
  VALUES (NEW.id, 3, 'bonus', 'Bônus de boas-vindas');
  
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 7. Criar função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 8. Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE coins_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE coin_packages ENABLE ROW LEVEL SECURITY;

-- 9. Políticas RLS para profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- 10. Políticas RLS para analysis_history
CREATE POLICY "Users can view own analyses"
  ON analysis_history FOR SELECT
  USING (auth.uid() = user_id);

-- 11. Políticas RLS para coins_transactions
CREATE POLICY "Users can view own transactions"
  ON coins_transactions FOR SELECT
  USING (auth.uid() = user_id);

-- 12. Políticas RLS para coin_packages
CREATE POLICY "Anyone can view active packages"
  ON coin_packages FOR SELECT
  USING (is_active = true);

-- 13. Inserir pacotes iniciais
INSERT INTO coin_packages (name, coins_amount, price_brl, discount_percentage, order_position)
VALUES
  ('Pacote Básico', 10, 9.90, 0, 1),
  ('Pacote Popular', 25, 19.90, 20, 2),
  ('Pacote Premium', 50, 34.90, 30, 3),
  ('Pacote Ultimate', 100, 59.90, 40, 4);

-- 14. Criar bucket para screenshots
INSERT INTO storage.buckets (id, name, public)
VALUES ('analysis-screenshots', 'analysis-screenshots', false);

-- 15. RLS para storage
CREATE POLICY "Users can upload own screenshots"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'analysis-screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view own screenshots"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'analysis-screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);