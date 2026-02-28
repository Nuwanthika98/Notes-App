import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { Note } from './entities/note.entity';

@Injectable()
export class NotesService {

  constructor(
    @InjectModel(Note.name)
    private noteModel: Model<Note>,
  ){}

  async create(createNoteDto: CreateNoteDto, userId: string) {
    
    const note = new this.noteModel({
      ...createNoteDto,
      user: userId});
    return await note.save();
  }

  async findAll(userId: string) {
    const notes = await this.noteModel.find({ user: userId }).populate('user').exec();
    return notes;
  }

  async findOne(id: string, userId: string) {
    const note = await this.noteModel.findById(id).exec();
    if (!note) {
      throw new Error('Note not found');
    };
    if (note.user.toString() !== userId) {
      throw new Error('Unauthorized access to this note');
    };
    return note;
  }

  async update(id: string, updateNoteDto: UpdateNoteDto) {
    const updatedNote = await this.noteModel.findByIdAndUpdate(id, updateNoteDto, { new: true });
    return updatedNote;
  }

  async remove(id: string) {
    await this.noteModel.findByIdAndDelete(id).exec();
    return `Removed the #${id} note`;
  }
}
