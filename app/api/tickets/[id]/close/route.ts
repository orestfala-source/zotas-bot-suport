import {NextRequest,NextResponse} from "next/server";
import {authUser,db} from "@/lib/server";
export const runtime="nodejs";
export async function POST(req:NextRequest,ctx:{params:Promise<{id:string}>}){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 const {id}=await ctx.params,{data,error}=await db().from("tickets").update({status:"closed",closed_at:new Date().toISOString()}).eq("id",id).eq("user_id",u.id).eq("status","open").select("id,status").maybeSingle();
 if(error)return NextResponse.json({error:error.message},{status:500});if(!data)return NextResponse.json({error:"Ticket not found"},{status:404});return NextResponse.json({ticket:data});
}
