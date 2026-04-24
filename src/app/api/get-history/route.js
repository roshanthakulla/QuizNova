export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const guestId = searchParams.get("guestId");

    const attempts = await Attempt.find({ guestId })
      .sort({ createdAt: -1 });

    return Response.json({ success: true, attempts });

  } catch (error) {
    return Response.json({ success: false, message: error.message });
  }
}
