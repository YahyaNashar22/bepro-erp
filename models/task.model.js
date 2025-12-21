import mongoose from "mongoose";

const { Schema, model } = mongoose;

const taskSchema = new Schema(
    {
        name: { type: String, required: true },
        description: { type: String, required: false },
        assignee: { type: Schema.Types.ObjectId, ref: "User", required: false },
        project_id: { type: Schema.Types.ObjectId, ref: "Project", required: true },
        deadline: { type: Date, required: false },
        files: [{ type: String, required: false }],
        price: { type: String, required: false },
        status: { type: String, enum: ['pending', 'completed', 'in progress', 'overdue'], required: true, default: 'in progress' }
    },
    {
        timestamps: true
    }
);

taskSchema.pre(/^find/, async function () {
    const Task = this.model;

    await Task.updateMany(
        {
            deadline: { $lt: new Date() },
            status: { $ne: "completed" },
        },
        {
            $set: { status: "overdue" },
        }
    );

    await Task.updateMany(
        {
            deadline: { $gt: new Date() },
            status: "overdue",
        },
        {
            $set: { status: "pending" },
        }
    );
});


const Task = model("Task", taskSchema);
export default Task;