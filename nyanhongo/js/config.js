// Supabase project settings, used for login and register. Both are safe to publish.
// Find them in the Supabase dashboard (see SUPABASE.md).
// NEVER put a secret key (sb_secret_...) or the service_role key here.
(function () {
  const config = {
    supabaseUrl: 'https://orludjuqxndxjmuffxdd.supabase.co', // like https://abcdefgh.supabase.co
    supabaseKey: 'sb_publishable_TXEgZVwRlvpaASMQEnD0tQ_snlzdPRB'  // the "publishable" key (sb_publishable_...) or the legacy "anon" key
  };
  if (typeof window !== 'undefined') window.NekoConfig = config;
  if (typeof module !== 'undefined') module.exports = config;
})();
