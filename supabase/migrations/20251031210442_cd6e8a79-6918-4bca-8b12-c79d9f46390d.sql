-- Criar função para processar análise (deduzir coins, salvar histórico e transação)
CREATE OR REPLACE FUNCTION public.process_analysis(
  p_user_id UUID,
  p_screenshot_url TEXT,
  p_overall_score INTEGER,
  p_analysis_data JSONB
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_analysis_id UUID;
BEGIN
  -- 1. Verificar e deduzir 1 coin
  UPDATE profiles
  SET coins_balance = coins_balance - 1
  WHERE id = p_user_id AND coins_balance >= 1;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Coins insuficientes ou usuário não encontrado';
  END IF;

  -- 2. Inserir análise no histórico
  INSERT INTO analysis_history (user_id, screenshot_url, overall_score, analysis_data, coins_spent)
  VALUES (p_user_id, p_screenshot_url, p_overall_score, p_analysis_data, 1)
  RETURNING id INTO v_analysis_id;

  -- 3. Registrar transação
  INSERT INTO coins_transactions (user_id, amount, transaction_type, description, related_analysis_id)
  VALUES (p_user_id, -1, 'analysis', 'Análise de perfil', v_analysis_id);

  RETURN v_analysis_id;
END;
$$;