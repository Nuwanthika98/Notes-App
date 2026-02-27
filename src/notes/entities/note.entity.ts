import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class Note extends Document{
  @Prop()
  title: string;

  @Prop()
  content: string;

  @Prop({ type: Types.ObjectId, ref: 'User'})
  user: Types.ObjectId;
}

export const NoteSchema = SchemaFactory.createForClass(Note);
