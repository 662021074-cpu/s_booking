export default function PaymentPage() {
  return (
    <div className="min-h-screen bg-[#1a120b] text-white flex flex-col items-center justify-center p-10">

      <h1 className="text-4xl font-bold mb-8">
        ระบบชำระเงิน
      </h1>

      <div className="bg-[#2b1d14] p-8 rounded-2xl shadow-lg w-full max-w-md">

        <p className="mb-4">ยอดที่ต้องชำระ: 1,500 บาท</p>

        <button className="w-full bg-[#d6b48a] text-black py-3 rounded-lg mb-4">
          ชำระผ่าน QR Code
        </button>

        <button className="w-full bg-[#d6b48a] text-black py-3 rounded-lg">
          ชำระผ่านบัตรเครดิต
        </button>

      </div>

      <p className="mt-8 text-sm text-gray-400">
        © 2026 Studio Booking System
      </p>

    </div>
  );
}