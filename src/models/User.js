import { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
  name: { type: String },
  email: {
    type: String,
    unique: true,
    required: [true, 'Email is required.'],
  },
  password: {
    type: String,
    required: [true, 'Password is required.'],
  },
  image: { type: String },
}, { timestamps: true });

const User = models.User || model('User', UserSchema);

export default User;