// http://localhost:3000/api/test
// http://localhost:3000/api/services
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://xlamtrajxkvqdozuurii.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJz$'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    console.log('Testing Supabase connection...')
    
    // Test with a simple query
    const { data, error } = await supabase
      .from('services')
      .select('count')
      .limit(1)

    if (error) {
      console.error('❌ Connection failed:', error.message)
      console.error('Error details:', error)
      return false
    }

    console.log('✅ Connection successful!')
    console.log('Response:', data)
    return true
  } catch (error) {
    console.error('❌ Unexpected error:', error)
    return false
  }
}

testConnection()