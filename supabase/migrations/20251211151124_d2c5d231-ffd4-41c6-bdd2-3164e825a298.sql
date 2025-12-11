-- Fix: Add explicit authorization check to process_analysis RPC
-- This ensures the function validates auth.uid() matches p_user_id
CREATE OR REPLACE FUNCTION public.process_analysis(p_user_id uuid, p_screenshot_url text, p_overall_score integer, p_analysis_data jsonb)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_analysis_id UUID;
BEGIN
  -- Explicit authorization check: ensure caller is authenticated
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;
  
  -- Explicit authorization check: ensure caller matches the user_id parameter
  IF auth.uid() != p_user_id THEN
    RAISE EXCEPTION 'Unauthorized: user_id mismatch';
  END IF;

  -- Validate score range
  IF p_overall_score < 0 OR p_overall_score > 100 THEN
    RAISE EXCEPTION 'Invalid score: must be between 0 and 100';
  END IF;
  
  -- Validate screenshot URL is not empty
  IF p_screenshot_url IS NULL OR length(p_screenshot_url) = 0 THEN
    RAISE EXCEPTION 'Invalid screenshot URL: cannot be empty';
  END IF;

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
$function$;