"use client";

export default function AboutContact() {
  return (
    <div className="p-10 space-y-16">
      {/* ✅ About Section */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-green-600 mb-4">About Our School</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Bright Future School is dedicated to nurturing young minds with a 
          balanced curriculum that encourages creativity, critical thinking, 
          and strong values. Our teachers are committed to providing the best 
          learning environment for students.
        </p>
      </section>

      {/* ✅ Contact Section */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-purple-600 mb-4">Contact Us</h2>
        <p className="text-lg text-gray-700">📧 Email:zahranosheen865@gmail.com</p>
        <p className="text-lg text-gray-700">📞 Phone:0317-0145512</p>
        <p className="text-lg text-gray-700">📍 Address: Education Road,Chiniot</p>
      </section>
    </div>
  );
}
