import { createServerClient } from "@supabase/ssr";
import { NextResponse,type NextRequest } from "next/server";
export async function updateSession(request:NextRequest){
 let response=NextResponse.next({request});
 const supabase=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>request.cookies.getAll(),setAll(values: { name: string; value: string; options?: any }[]){values.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});values.forEach(({name,value,options})=>response.cookies.set(name,value,options));}}});
 const {data:{user}}=await supabase.auth.getUser();
 if(request.nextUrl.pathname.startsWith("/admin") && request.nextUrl.pathname!=="/admin/login" && (!user || !process.env.ADMIN_EMAIL || user.email?.toLowerCase()!==process.env.ADMIN_EMAIL.toLowerCase())){const url=request.nextUrl.clone();url.pathname="/admin/login";return NextResponse.redirect(url);}
 return response;
}
