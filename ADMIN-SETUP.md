# Admin dashboard setup
1. Create a Supabase project.
2. Replace YOUR_ADMIN_EMAIL in supabase/schema.sql with your exact admin email, then run the SQL in Supabase SQL Editor. This creates the projects table, RLS, public image bucket, and seeds the existing six projects.
3. In Supabase Authentication, enable Email/Password and create your admin user with the same email.
4. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and ADMIN_EMAIL in Vercel project environment variables (Production, Preview, Development). Never add a service-role key to NEXT_PUBLIC variables.
5. Redeploy from the feature branch after adding the dependencies.
6. Visit /admin/login. Create projects with title, category, description, upload images, paste their returned URLs one per line, and tick Publish immediately. Existing project gallery, slideshow and zoom use the same Project shape and remain supported.
Security: middleware checks session and admin email; every mutation action checks it again; database and Storage RLS enforce the admin email. Upload validation is JPG/PNG/WEBP/GIF and 8MB per file.
