export default function Home() {
  const programs = [
    {
      title: "Education Aid 📚",
      points: [
        "Distribution of school supplies and books",
        "Financial support for underprivileged students",
        "School enrollment support",
      ],
    },
    {
      title: "Relief Work 🤝",
      points: [
        "Food and ration distribution",
        "Clothing and essential household items",
        "Seasonal relief support",
        "Rehabilitation support",
      ],
    },
    {
      title: "Emergency Support 🚑",
      points: [
        "Medical emergency aid",
        "Disaster and crisis response",
        "Immediate family support",
        "Community mobilization for urgent needs",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
<div className="flex justify-end gap-3 p-4 bg-white shadow">
  <button className="px-4 py-2 bg-green-600 text-white rounded">English</button>
  <button className="px-4 py-2 bg-blue-600 text-white rounded">اردو</button>
  <button className="px-4 py-2 bg-purple-600 text-white rounded">کٲشُر</button>
</div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-green-700 to-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Amanah Welfare Trust Wangam Shangus
        </h1>
        <p className="text-xl italic mb-6">
          Serving humanity with compassion, dignity, and hope—building stronger communities for a better tomorrow.
        </p>
        <p className="max-w-3xl mx-auto mb-8">
          Amanah Welfare Trust Wangam Shangus is a community-driven charitable organization dedicated to uplifting lives through compassion, service, and sustainable development.
        </p>
        <button className="bg-white text-green-700 px-6 py-3 rounded-xl font-bold">
          Donate Now
        </button>
      </section>

      {/* About */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">About Us</h2>
        <p className="mb-4">
          Founded with a vision to serve humanity and uplift underserved communities,
          Amanah Welfare Trust was established to address social, educational, and humanitarian needs.
        </p>
        <p>
          Our vision is to build a compassionate, empowered, and self-reliant society.
        </p>
      </section>

      {/* Programs */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">
          Programs / Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {programs.map((program) => (
            <div
              key={program.title}
              className="p-6 rounded-2xl shadow-lg border"
            >
              <h3 className="text-xl font-bold mb-4">{program.title}</h3>
              <ul className="list-disc ml-5 space-y-2">
                {program.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>



      {/* Contact */}
<section className="py-16 px-6 text-center">
  <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

  <p>📍 Wangam Shangus, Anantnag</p>
<iframe
  src="https://www.google.com/maps?q=Wangam%20Shangus%20Anantnag&output=embed"
  width="100%"
  height="300"
  className="rounded-xl mt-4"
></iframe>

  <p className="mt-4">📞 9797198240 | 9149602262</p>
  <p>🌐 amanahtrustwangam.org</p>
</section>
    </div>
  );
}