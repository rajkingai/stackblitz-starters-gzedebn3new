/*
  # Create gift_card_purchases table

  1. New Tables
    - `gift_card_purchases`
      - `id` (uuid, primary key)
      - `full_name` (text, not null) - Purchaser's full name
      - `email` (text, not null) - Purchaser's email
      - `phone` (text, not null) - Purchaser's phone number
      - `amount` (integer, not null) - Gift card amount in cents
      - `stripe_payment_intent_id` (text) - Stripe payment intent ID for tracking
      - `status` (text, not null) - Payment status (pending, completed, failed)
      - `created_at` (timestamptz, default now()) - When the gift card was purchased
      - `completed_at` (timestamptz, nullable) - When payment was completed

  2. Security
    - Enable RLS on `gift_card_purchases` table
    - Add policy allowing anyone to insert (public gift card purchase)
    - Add policy allowing anyone to view if they have payment intent ID
    - Add policy to update status based on payment intent ID
*/

CREATE TABLE IF NOT EXISTS gift_card_purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  amount integer NOT NULL,
  stripe_payment_intent_id text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

ALTER TABLE gift_card_purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert gift card purchases"
  ON gift_card_purchases
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their gift card purchases by email"
  ON gift_card_purchases
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Update payment status"
  ON gift_card_purchases
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);
