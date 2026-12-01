import {NextRequest,NextResponse} from "next/server";
import {authUser,isAdmin,db} from "@/lib/server";
export const runtime="nodejs";
export async function GET(req:NextRequest){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");
 if(!u||!isAdmin(u.id))return NextResponse.json({error:"Forbidden"},{status:403});
 const s=db();
 const {data:tickets,error}=await s.from("tickets").select("id,user_id,status,created_at,closed_at").order("created_at",{ascending:false}).limit(100);
 if(error)return NextResponse.json({error:error.message},{status:500});
 const ids=[...new Set((tickets||[]).map(t=>t.user_id))];
 const {data:users}=ids.length?await s.from("users").select("id,first_name,username").in("id",ids):{data:[] as any[]};
 const byId=new Map((users||[]).map(x=>[x.id,x]));
 return NextResponse.json({tickets:(tickets||[]).map(t=>({...t,user:byId.get(t.user_id)||null}))});
}
