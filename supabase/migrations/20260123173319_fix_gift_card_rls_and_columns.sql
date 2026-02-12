/*
  # Fix Gift Card Purchases Security and Schema

  1. Security Updates
    - Fix overly permissive RLS policies
    - Allow anonymous inserts for gift card purchases
    - Restrict updates to service role only (for webhook)
    - Remove public SELECT access (gift cards are private)

  2. Schema Updates
    - Add stripe_checkout_session_id column to properly track sessions
    - Keep stripe_payment_intent_id for the actual payment intent
    - Add index on stripe_checkout_session_id for webhook lookups
*/

-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Anyone can insert gift card purchases" ON gift_card_purchases;
DROP POLICY IF EXISTS "Users can view their gift card purchases by email" ON gift_card_purchases;
DROP POLICY IF EXISTS "Update payment status" ON gift_card_purchases;

-- Add stripe_checkout_session_id column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'gift_card_purchases' AND column_name = 'stripe_checkout_session_id'
  ) THEN
    ALTER TABLE gift_card_purchases ADD COLUMN stripe_checkout_session_id text;
  END IF;
END $$;

-- Create index for webhook lookups
CREATE INDEX IF NOT EXISTS idx_gift_card_purchases_checkout_session 
  ON gift_card_purchases(stripe_checkout_session_id);

-- Create secure RLS policies

-- Allow anonymous users to insert gift card purchases (for checkout)
CREATE POLICY "Allow anonymous gift card purchase creation"
  ON gift_card_purchases
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to insert gift card purchases (for checkout)
CREATE POLICY "Allow authenticated gift card purchase creation"
  ON gift_card_purchases
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Only service role can update gift card purchases (for webhook)
CREATE POLICY "Service role can update gift card purchases"
  ON gift_card_purchases
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Only service role can select gift card purchases (for webhook and admin)
CREATE POLICY "Service role can view gift card purchases"
  ON gift_card_purchases
  FOR SELECT
  TO service_role
  USING (true);
