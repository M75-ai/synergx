import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nwhutvfworsmxngricie.supabase.co'
const supabaseKey = 'sb_publishable_O03CqC6zQAwjMG3hGEL7rw_lgp66P0a'

export const supabase = createClient(supabaseUrl, supabaseKey)