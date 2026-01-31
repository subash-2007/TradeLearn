import mongoose from 'mongoose';

const quizQuestionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctIndex: { type: Number, required: true },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    description: { type: String, required: true },
    contentSections: [
      {
        heading: String,
        body: String,
      },
    ],
    quiz: [quizQuestionSchema],
  },
  { timestamps: true }
);

const Course = mongoose.model('Course', courseSchema);

export default Course;

