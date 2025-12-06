-- Add INSERT policy for analysis_history table to allow users to create their own analyses
CREATE POLICY "Users can insert own analyses"
ON public.analysis_history
FOR INSERT
WITH CHECK (auth.uid() = user_id);