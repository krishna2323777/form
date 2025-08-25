-- Create table for storing market entry memo data
CREATE TABLE market_entry_memos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Memo metadata
    memo_name TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'completed', 'archived')),
    
    -- Business Profile Data
    business_name TEXT,
    industry TEXT,
    company_size TEXT,
    current_markets TEXT[], -- Array of current markets
    entry_goals TEXT[], -- Array of entry goals
    timeline TEXT,
    
    -- Jurisdiction Data
    primary_jurisdiction TEXT,
    secondary_jurisdictions TEXT[], -- Array of secondary jurisdictions
    tax_treaties TEXT[], -- Array of tax treaties
    
    -- Business Structure Data
    business_structure TEXT,
    companies JSONB, -- Store companies as JSON array
    relationships JSONB, -- Store relationships as JSON array
    
    -- Tax Considerations Data
    tax_queries TEXT[], -- Array of tax queries
    specific_concerns TEXT,
    transaction_types TEXT[], -- Array of transaction types
    
    -- Entry Options Data
    target_markets TEXT[], -- Array of target markets
    activities TEXT[], -- Array of business activities
    expected_revenue TEXT,
    entry_option TEXT,
    compliance_priorities TEXT[], -- Array of compliance priorities
    
    -- User and session data
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    session_id TEXT,
    
    -- Memo generation data
    memo_content JSONB, -- Store the generated memo content
    memo_version TEXT DEFAULT 'free', -- 'free' or 'premium'
    generated_at TIMESTAMP WITH TIME ZONE,
    
    -- Additional metadata
    tags TEXT[],
    notes TEXT
);

-- Create indexes for better query performance
CREATE INDEX idx_market_entry_memos_user_id ON market_entry_memos(user_id);
CREATE INDEX idx_market_entry_memos_created_at ON market_entry_memos(created_at);
CREATE INDEX idx_market_entry_memos_status ON market_entry_memos(status);
CREATE INDEX idx_market_entry_memos_primary_jurisdiction ON market_entry_memos(primary_jurisdiction);
CREATE INDEX idx_market_entry_memos_business_name ON market_entry_memos(business_name);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_market_entry_memos_updated_at 
    BEFORE UPDATE ON market_entry_memos 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE market_entry_memos ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to see only their own memos
CREATE POLICY "Users can view their own memos" ON market_entry_memos
    FOR SELECT USING (auth.uid() = user_id);

-- Create policy to allow users to insert their own memos
CREATE POLICY "Users can insert their own memos" ON market_entry_memos
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create policy to allow users to update their own memos
CREATE POLICY "Users can update their own memos" ON market_entry_memos
    FOR UPDATE USING (auth.uid() = user_id);

-- Create policy to allow users to delete their own memos
CREATE POLICY "Users can delete their own memos" ON market_entry_memos
    FOR DELETE USING (auth.uid() = user_id);

-- Create a view for easier querying of memo summaries
CREATE VIEW memo_summaries AS
SELECT 
    id,
    user_id,
    memo_name,
    business_name,
    primary_jurisdiction,
    status,
    created_at,
    updated_at,
    memo_version,
    array_length(current_markets, 1) as current_markets_count,
    array_length(target_markets, 1) as target_markets_count,
    jsonb_array_length(companies) as companies_count
FROM market_entry_memos;

-- Grant necessary permissions
GRANT ALL ON market_entry_memos TO authenticated;
GRANT SELECT ON memo_summaries TO authenticated;
