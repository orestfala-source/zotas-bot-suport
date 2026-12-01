import {NextRequest,NextResponse} from "next/server";
import {authUser,isAdmin,db} from "@/lib/server";
export const runtime="nodejs";
export async function POST(req:NextRequest,ctx:{params:Promise<{id:string}>}){
 const u=authUser(req.headers.get("x-telegram-init-data")||"");if(!u||!isAdmin(u.id))return NextResponse.json({error:"Forbidden"},{status:403});
 const {id}=await ctx.params;const {data,error}=await db().from("tickets").update({status:"closed",closed_at:new Date().toISOString()}).eq("id",id).eq("status","open").select("id,status").maybeSingle();
 if(error)return NextResponse.json({error:error.message},{status:500});if(!data)return NextResponse.json({error:"Ticket not found or already closed"},{status:404});return NextResponse.json({ticket:data});
}
