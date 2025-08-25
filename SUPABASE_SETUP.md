# Supabase Setup for Market Entry Memo System

## Project Details
- **Project ID**: `ioztpmluibvrvkvywvnp`
- **URL**: `https://ioztpmluibvrvkvywvnp.supabase.co`
- **Anon Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvenRwbWx1aWJ2cnZrdnl3dm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDcxMzY0OTQsImV4cCI6MjA2MjcxMjQ5NH0.E3ktAWoXBGSpb1NIEaj070ZY6LfngvLUXhZ3iNsH-eg`

## Setup Instructions

### 1. Create the Database Table

Run the SQL query from `supabase_memo_table.sql` in your Supabase SQL Editor:

```sql
-- Copy and paste the entire content from supabase_memo_table.sql
-- This will create:
-- - market_entry_memos table
-- - memo_summaries view
-- - Indexes for performance
-- - Row Level Security policies
-- - Triggers for automatic timestamp updates
```

### 2. Install Supabase Client

```bash
npm install @supabase/supabase-js
```

### 3. Environment Variables

Create a `.env` file in your project root:

```env
VITE_SUPABASE_URL=https://ioztpmluibvrvkvywvnp.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvenRwbWx1aWJ2cnZrdnl3dm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDcxMzY0OTQsImV4cCI6MjA2MjcxMjQ5NH0.E3ktAWoXBGSpb1NIEaj070ZY6LfngvLUXhZ3iNsH-eg
```

### 4. Table Structure

The `market_entry_memos` table stores all form data from the MemoWizard:

#### Core Fields:
- **Business Profile**: `business_name`, `industry`, `company_size`, `current_markets`, `entry_goals`, `timeline`
- **Jurisdictions**: `primary_jurisdiction`, `secondary_jurisdictions`, `tax_treaties`
- **Business Structure**: `business_structure`, `companies` (JSONB), `relationships` (JSONB)
- **Tax Considerations**: `tax_queries`, `specific_concerns`, `transaction_types`
- **Entry Options**: `target_markets`, `activities`, `expected_revenue`, `entry_option`, `compliance_priorities`

#### Metadata:
- **Memo Info**: `memo_name`, `status`, `memo_version`
- **User Data**: `user_id`, `session_id`
- **Timestamps**: `created_at`, `updated_at`
- **Content**: `memo_content` (JSONB), `generated_at`

### 5. Usage Examples

#### Create a new memo:
```typescript
import { memoService } from './lib/supabase';

const newMemo = await memoService.create(formData, userId);
```

#### Update a memo:
```typescript
const updatedMemo = await memoService.update(memoId, updatedFormData);
```

#### Get user's memos:
```typescript
const userMemos = await memoService.getAllForUser(userId);
```

#### Mark memo as completed:
```typescript
await memoService.markAsCompleted(memoId, generatedContent);
```

### 6. Security Features

- **Row Level Security (RLS)** enabled
- Users can only access their own memos
- Automatic user authentication checks
- Secure API key handling

### 7. Performance Optimizations

- Indexes on frequently queried fields
- JSONB for complex data structures
- Efficient array operations
- Summary view for quick listing

### 8. Data Types

#### Arrays (TEXT[]):
- `current_markets`
- `entry_goals`
- `secondary_jurisdictions`
- `tax_treaties`
- `tax_queries`
- `transaction_types`
- `target_markets`
- `activities`
- `compliance_priorities`

#### JSONB Objects:
- `companies`: Array of company objects with id, name, country, type
- `relationships`: Array of relationship objects with sourceId, targetId, type, percentage
- `memo_content`: Generated memo content structure

### 9. Status Values

- `draft`: Memo is being created/edited
- `completed`: Memo has been generated
- `archived`: Memo has been archived

### 10. Version Types

- `free`: Basic memo with executive summary
- `premium`: Full memo with detailed analysis

### 11. Integration with React Components

The Supabase service is designed to work seamlessly with the existing React components:

- `MemoWizard.tsx` - Form data collection
- `MemoPreviewStep.tsx` - Data preview
- `MemoContent.tsx` - Generated content display

### 12. Error Handling

All service functions include proper error handling and logging:

```typescript
if (error) {
  console.error('Error creating memo:', error);
  return null;
}
```

### 13. Testing the Setup

1. Run the SQL script in Supabase
2. Test creating a memo via the React app
3. Verify data appears in the Supabase dashboard
4. Check that RLS policies are working correctly

### 14. Monitoring

Monitor your Supabase dashboard for:
- Database performance
- API usage
- Error logs
- User activity

This setup provides a complete, secure, and scalable solution for storing and managing market entry memo data.
