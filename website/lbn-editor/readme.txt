=== Loved by Neighbors App Editor ===
Private page for changing what the app shows. Open "App content" in the WordPress menu, or go to /app-editor/.

Only the administrator who first activates the plugin can open it (option lbne_owner).

How it works: the page talks only to this website. The website signs each request with its own key (option lbne_keypair) and sends it to the Supabase edge function app-content-admin, which checks the signature against public.app_admin_keys. The forms come from supabase/functions/app-content-admin/schema.ts, so changing a field does not need a new plugin.

Pictures are cut, shrunk and drawn new in the browser, which drops hidden details such as the location, and then stored in the public bucket app-content under photos/.

Connecting a new installation: read /wp-json/lbn-editor/v1/key and add that public key to public.app_admin_keys.
