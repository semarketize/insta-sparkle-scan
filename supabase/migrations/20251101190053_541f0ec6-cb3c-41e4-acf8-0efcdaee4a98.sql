-- Remover coins gratuitos iniciais
-- Alterar função handle_new_user para dar 0 coins em vez de 3
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, full_name, coins_balance)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', SPLIT_PART(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'full_name',
    0  -- Mudado de 3 para 0
  );
  
  -- Não registrar mais transação de bônus inicial
  
  RETURN NEW;
END;
$$;