import { connectDB } from "../../../../lib/mongodb";
import User from "../../../../models/User";

/* GET METHOD */

export async function GET() {
  await connectDB();

  const users = await User.find();

  return Response.json(users);
}
/* POST METHOD */

export async function POST(req) {
  await connectDB();

  const body = await req.json();

  console.log("New User:", body);

  const newUser = await User.create(body);

  return Response.json({
    message: "User Saved Successfully",
    data: newUser,
  });
}

/* PUT METHOD */
export async function PUT(req) {
  await connectDB();

  const body = await req.json();

  const updatedUser = await User.findByIdAndUpdate(
    body.id,
    {
      name: body.name,
      email: body.email,
    },
    { new: true },
  );

  return Response.json(updatedUser);
}

// DELETE METHOD
export async function DELETE(req) {
  await connectDB();

  const { id } = await req.json();

  await User.findByIdAndDelete(id);

  return Response.json({ message: "User deleted" });
}
