export async function POST(req, { params }) {
  console.log("🚀 Resend Verification API Called");

  await ConnectDBHandler();

  const { salonID, specialistID } = params;

  const Salon = await SalonModel.findById(salonID).select("Specialists name");
  if (!Salon) {
    return NextResponse.json({ message: "Salon not found" }, { status: 404 });
  }

  const specialist = Salon.Specialists.id(specialistID);
  if (!specialist) {
    return NextResponse.json({ message: "Specialist not found" }, { status: 404 });
  }

  // تولید توکن جدید
  const token = crypto.randomBytes(4).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 5);
  const expires = new Date(Date.now() + 60 * 60 * 1000);

  specialist.verificationToken = token;
  specialist.verificationExpiresAt = expires;

  await Salon.save();

  const baseURL = process.env.NEXT_PUBLIC_APP_BackendURL_Domain?.replace(/\/$/, "");
  const verifyLink = `${baseURL}/fa/verify-personnel?personnelId=${specialist._id}&token=${token}`;
  const safeLink = encodeURIComponent(verifyLink);

  const firstName = sanitize(specialist.FullName).split(/\s+/)[0] || "";
  const salonName = sanitize(Salon.name).split(/\s+/)[0] || "";

  const APIKEY = process.env.NEXT_PUBLIC_KavehNegarAPIKey;
  const apiUrl = `https://api.kavenegar.com/v1/${APIKEY}/verify/lookup.json`;

  try {
    const response = await axios.post(apiUrl, null, {
      params: {
        receptor: specialist.PhoneNumber,
        token: firstName,
        token2: salonName,
        token3: safeLink,
        template: "Personnelverification",
      },
    });

    console.log("✅ Kavenegar response:", response?.data);
    return NextResponse.json({ message: "Verification link resent" });
  } catch (err) {
    console.error("❌ Kavenegar error:", err.response?.data || err.message);
    return NextResponse.json(
      { message: "Failed to send verification SMS", error: err.response?.data || err.message },
      { status: 500 }
    );
  }
}
