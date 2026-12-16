import {createClient} from "@/lib/supabase/server";
import type {Project} from "@/lib/helpers";
export async function getPublishedProjects():Promise<Project[]>{
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)return [];
 const supabase=await createClient();
 const {data,error}=await supabase.from("projects").select("title,category,description,images").eq("published",true).order("sort_order",{ascending:true}).order("created_at",{ascending:false});
 if(error){console.error("Project query failed:",error.message);return [];}
 return (data??[]).map(p=>({title:p.title,category:p.category,description:p.description??"",images:p.images??[]}));
}
