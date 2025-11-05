import  {Schema, model,models} from "mongoose";

export const videoDimension = {
    height: 1080,
    width: 1920
} as const
export interface videoInterface {
   _id?: string,
   title: string,
   description: string,
   videoUrl: string,
   thumbnailUrl: string,
   controls?: boolean,
   transformation?: {
    height: number,
    width: number,
    quality?: number
   }

}

const videoSchema = new Schema<videoInterface>({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    videoUrl: {
        type: String,
        required: true
    },
    thumbnailUrl: {
        type: String,
        required: true
    },
    controls: {
        type: Boolean,
        default: true
    },
    transformation: {
        height: {
            type: Number,
            default: videoDimension.height as number
        },
        width: {
            type: Number,
            default: videoDimension.width as number
        },
        quality: {
            type: Number,
            min: 1,
            max: 100
        }
    }
}, {timestamps: true}) 

 export const videoModel = models.video || model<videoInterface>("video", videoSchema)