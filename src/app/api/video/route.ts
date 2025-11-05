import { authOptions } from "@/lib/auth";
import { videoDimension, videoInterface, videoModel } from "@/Models/video";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { dbConnection } from "@/lib/dbConnection";

export async function POST(req: NextRequest) {
  try {
    // check user Authentication

    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({
        success: false,
        status: 401,
        message: "Unauthorized request.",
      },
      {status: 401}
    );
    }
    const body: videoInterface = await req.json();
    if (
      !body.title ||
      !body.description ||
      !body.thumbnailUrl ||
      !body.videoUrl
    ) {
      return NextResponse.json({
        success: false,
        status: 404,
        message: "Missing required fields.",
      },
      {status: 404}
    );
    }
    await dbConnection();
    const videoData = {
      ...body,
      controls: body.controls || true,
      transformation: {
        height: videoDimension.height,
        width: videoDimension.width,
        quality: body.transformation?.quality || 100,
      },
    };

    const video = await videoModel.create(videoData);
    if (!video) {
      return NextResponse.json({
        success: false,
        status: 500,
        message: "video upload failed due to server error.",
      },
      {status: 500}
    );
    }
    return NextResponse.json({
      success: true,
      status: 200,
      message: "video successfully uploaded.",
    },
    {status: 200}
  );
  } catch (error: unknown) {
    return NextResponse.json({
      success: false,
      status: 500,
      message: "Server error.",
    }, 
    {status: 500}
  );
  }
}

export async function GET () {
    try {
        await dbConnection();
        const videos = await videoModel.find().sort({createdAt: -1})
        if(!videos || videos.length === 0) {
            return  NextResponse.json({
            success: false,
            status: 500,
            message: "No videos found."
         })
        }
        return  NextResponse.json({
            success: true,
            status: 200,
            message: "videos successfully loaded.",
            data: videos
         })
    } catch (error: unknown) {
        return  NextResponse.json({
            success: false,
            status: 500,
            message: "No videos found due to server error."
         })
    }
}