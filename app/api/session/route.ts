import {NextRequest,NextResponse} from "next/server";
import {authUser,isAdmin} from "@/lib/server";
export const runtime="nodejs";
export async function GET(req:NextRequest){
 const user=authUser(req.headers.get("x-telegram-init-data")||"");
 if(!user)return NextResponse.json({error:"Open this app from Telegram"},{status:401});
 return NextResponse.json({user,isAdmin:isAdmin(user.id)});
}
