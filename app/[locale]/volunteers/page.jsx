import Image from 'next/image';

export default function Volunteers() {
  return (
    <div>
      <section className="w-full flex justify-center py-5">
        <div className="max-w-300 w-full px-4 md:px-10">
          <div className="bg-[linear-gradient(rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.7)_100%),url('https://lh3.googleusercontent.com/aida-public/AB6AXuC2of7ziYosqKybrKtPyGtEj0Xg3BNXNE7Dp8EQT9rF7YsQmFmL7Rmlp71kv8p9o1qogyYO42gfSxbNNL2oaF4yOay8jKKXy2C9mJJeC4AelWhHREv-QnLUumc-LZwWOB8rK42WzGneiEP86kYcAdWZ9tD751tBaBa8oDqgCMBB5P25icVy0eHphRJhIsfLy5zZAjFWvCVNb-4ARmE7nvSJA2kbOjtt2NaQ7ru0pZffayqOMCcIgSuZ_RIPWhUAnX2DcbPeYRb6GMtC')]  flex min-h-130 flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-start justify-end px-10 pb-16 relative overflow-hidden">
            <div className="flex flex-col gap-3 text-left max-w-2xl relative z-10">
              <span className="bg-[#0DA6F2]/20 text-[#0DA6F2] border border-[#0DA6F2]/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider w-fit">
                Volunteer with purpose
              </span>
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl ">
                Transform Lives, Starting with Yours
              </h1>
              <p className="text-white/90 text-base font-normal leading-relaxed md:text-lg">
                Empowering youth in El Salvador through entrepreneurship,
                financial literacy, and work readiness. Become a mentor today
                and inspire the next generation of leaders.
              </p>
            </div>
            <div className="flex gap-4 relative z-10">
              <button className="flex min-w-45 cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-[#0DA6F2] text-white text-base font-bold transition-transform hover:scale-105">
                Start Volunteering
              </button>
              <button className="flex min-w-45 cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-white/10 text-white border border-white/30 backdrop-blur-sm text-base font-bold transition-all hover:bg-white hover:text-[#111618]">
                Watch Stories
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full flex justify-center py-10">
        <div className="max-w-300 w-full px-4 md:px-10">
          <div className="flex flex-wrap gap-4">
            <div className="flex min-w-60 flex-1 flex-col gap-2 rounded-xl p-8 border border-[#dbe2e6]  bg-white  shadow-sm">
              <span className=" text-[#0DA6F2] text-3xl"></span>
              <p className="text-[#111618]  text-base font-medium">
                Active Volunteers
              </p>
              <p className="text-[#111618]  tracking-tight text-3xl font-black">
                1,200+
              </p>
            </div>
            <div className="flex min-w-60 flex-1 flex-col gap-2 rounded-xl p-8 border border-[#dbe2e6]  bg-white  shadow-sm">
              <span className=" text-[#0DA6F2] text-3xl"></span>
              <p className="text-[#111618]  text-base font-medium">
                Students Reached
              </p>
              <p className="text-[#111618]  tracking-tight text-3xl font-black">
                50,000+
              </p>
            </div>
            <div className="flex min-w-60 flex-1 flex-col gap-2 rounded-xl p-8 border border-[#dbe2e6]  bg-white  shadow-sm">
              <span className=" text-[#0DA6F2] text-3xl"></span>
              <p className="text-[#111618]  text-base font-medium">
                Years of Impact
              </p>
              <p className="text-[#111618]  tracking-tight text-3xl font-black">
                45+
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full flex justify-center py-16 bg-white ">
        <div className="max-w-300 w-full px-4 md:px-10">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-4 text-center items-center">
              <h2 className="text-[#111618]  tracking-tight text-4xl font-black max-w-2xl">
                Why Volunteer with JA El Salvador?
              </h2>
              <p className="text-[#607c8a]  text-lg font-normal max-w-2xl">
                Your time and expertise can change the trajectory of a young
                life. Join our community of change-makers and business
                professionals.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-4 rounded-xl border border-[#dbe2e6]  bg-white  p-8 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-[#0DA6F2]/10 flex items-center justify-center text-[#0DA6F2]">
                  <span></span>
                </div>
                <h3 className="text-xl font-bold">Social Impact</h3>
                <p className="text-[#607c8a]  leading-relaxed">
                  Directly contribute to the development of Salvadoran youth by
                  sharing your real-world experience.
                </p>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-[#dbe2e6]  bg-white  p-8 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-[#0DA6F2]/10 flex items-center justify-center text-[#0DA6F2]">
                  <span></span>
                </div>
                <h3 className="text-xl font-bold">Professional Growth</h3>
                <p className="text-[#607c8a]  leading-relaxed">
                  Enhance your leadership and communication skills while
                  mentoring the entrepreneurs of tomorrow.
                </p>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-[#dbe2e6]  bg-white  p-8 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-[#0DA6F2]/10 flex items-center justify-center text-[#0DA6F2]">
                  <span></span>
                </div>
                <h3 className="text-xl font-bold">Global Network</h3>
                <p className="text-[#607c8a]  leading-relaxed">
                  Connect with a worldwide network of professionals across 100+
                  countries in the JA network.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full flex justify-center py-16">
        <div className="max-w-300 w-full px-4 md:px-10">
          <div className="flex flex-col gap-10">
            <h2 className="text-[#111618]  text-3xl font-bold text-center">
              Types of Volunteering
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group relative overflow-hidden rounded-xl h-75 cursor-pointer">
                <Image
                  alt="mentory image"
                  fill
                  src="/volunteers/mentory.png"
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                  <h4 className="text-white text-xl font-bold mb-2">
                    Mentorship
                  </h4>
                  <p className="text-white/80 text-sm">
                    Guide a student through their first business venture or
                    career planning.
                  </p>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl h-linear cursor-pointer">
                <Image
                  alt="mentory image"
                  fill
                  src="/volunteers/classroomprogram.png"
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                  <h4 className="text-white text-xl font-bold mb-2">
                    Classroom Programs
                  </h4>
                  <p className="text-white/80 text-sm">
                    Deliver JA curriculum directly to students in local schools.
                  </p>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl h-linear cursor-pointer">
                <Image
                  alt="mentory image"
                  fill
                  src="/volunteers/specialevent.png"
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                  <h4 className="text-white text-xl font-bold mb-2">
                    Special Events
                  </h4>
                  <p className="text-white/80 text-sm">
                    Help organize competitions, workshops, and youth leadership
                    summits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full flex justify-center py-16 bg-background-light ">
        <div className="max-w-300 w-full px-4 md:px-10">
          <div className="flex flex-col gap-10">
            <div className="flex justify-between items-end">
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black text-[#111618] ">
                  Volunteer Stories
                </h2>
                <p className="text-[#607c8a] ">
                  Hear from those who are already making a difference.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white  p-8 rounded-xl shadow-sm border border-[#dbe2e6]  flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <Image
                    alt="Elena Morales"
                    src="/volunteers/elenaMorales.png"
                    width={64} // Corresponde a w-16 (16 * 4px)
                    height={64} // Corresponde a h-16
                    loading="eager"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="font-bold text-lg">Elena Morales</h5>
                    <p className="text-sm text-[#607c8a] ">
                      Marketing Director, TechCo
                    </p>
                  </div>
                </div>
                <p className="italic text-[#111618] ">
                  &quot;Being a mentor for the Company Program was more
                  rewarding than I expected. Seeing these kids pitch their ideas
                  with such confidence is incredible.&quot;
                </p>
                <div className="text-[#0DA6F2]/40">
                  <span className=" text-4xl leading-none"></span>
                </div>
              </div>
              <div className="bg-white  p-8 rounded-xl shadow-sm border border-[#dbe2e6]  flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <Image
                    alt="Roberto Gomez"
                    src="/volunteers/robertoGomez.png"
                    width={64}
                    height={64}
                    loading="eager"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="font-bold text-lg">Roberto Gomez</h5>
                    <p className="text-sm text-[#607c8a] ">
                      Bank Manager, Banco Sal
                    </p>
                  </div>
                </div>
                <p className="italic text-[#111618] ">
                  &quot;Teaching financial literacy in local schools allows me
                  to give back to my community in a way that actually secures
                  their future.&quot;
                </p>
                <div className="text-[#0DA6F2]/40">
                  <span className=" text-4xl leading-none"></span>
                </div>
              </div>
              <div className="bg-white  p-8 rounded-xl shadow-sm border border-[#dbe2e6]  flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <Image
                    alt="Carlos Ortiz"
                    src="/volunteers/carlosOrtiz.png"
                    width={64} // Corresponde a w-16 (16 * 4px)
                    height={64} // Corresponde a h-16
                    loading="eager"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="font-bold text-lg">Carlos Ortiz</h5>
                    <p className="text-sm text-[#607c8a] ">
                      Entrepreneur, StartupHub
                    </p>
                  </div>
                </div>
                <p className="italic text-[#111618] ">
                  &quot;I was a JA student 10 years ago. Now, returning as a
                  volunteer feels like closing a beautiful circle of
                  empowerment.&quot;
                </p>
                <div className="text-[#0DA6F2]/40">
                  <span className=" text-4xl leading-none"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="w-full flex justify-center py-20 bg-white "
        id="volunteerForm"
      >
        <div className="max-w-250 w-full px-4 md:px-10">
          <div className="bg-background-light  rounded-2xl p-10 md:p-16 border border-[#dbe2e6]  flex flex-col gap-10">
            <div className="flex flex-col gap-3 text-center">
              <h2 className="text-3xl font-black">Join the Movement</h2>
              <p className="text-[#607c8a] ">
                Complete this quick application to start your journey as a JA
                volunteer.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto flex items-center gap-4 mb-4">
              <div className="flex-1 h-2 bg-[#0DA6F2] rounded-full"></div>
              <div className="flex-1 h-2 bg-[#0DA6F2]/20 rounded-full"></div>
              <div className="flex-1 h-2 bg-[#0DA6F2]/20 rounded-full"></div>
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold">Full Name</label>
                <input
                  type="text"
                  className="rounded-lg border-[#dbe2e6] dark:border-gray-700 dark:bg-background-dark focus:ring-primary focus:border-primary"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold">Email Address</label>
                <input
                  type="email"
                  className="rounded-lg border-[#dbe2e6] dark:border-gray-700 dark:bg-background-dark focus:ring-primary focus:border-primary"
                  placeholder="john@example.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold">
                  Current Company/Institution
                </label>
                <input
                  type="text"
                  className="rounded-lg border-[#dbe2e6] dark:border-gray-700 dark:bg-background-dark focus:ring-primary focus:border-primary"
                  placeholder="Company Name"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold">Professional Area</label>
                <select className="rounded-lg border-[#dbe2e6]   focus:ring-[#0DA6F2] focus:border-[#0DA6F2]">
                  <option>Business &amp; Finance</option>
                  <option>Technology &amp; IT</option>
                  <option>Education</option>
                  <option>Marketing &amp; Comms</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-bold">
                  Why do you want to volunteer with JA?
                </label>
                <textarea
                  className="rounded-lg border-[#dbe2e6]   focus:ring-[#0DA6F2] focus:border-[#0DA6F2]"
                  placeholder="Tell us a bit about your motivation..."
                  rows="4"
                ></textarea>
              </div>
              <div className="md:col-span-2 flex items-start gap-3 py-2">
                <input
                  type="checkbox"
                  className="rounded text-primary focus:ring-primary mt-1"
                />
                <label className="text-sm text-[#607c8a] ">
                  I agree to the privacy policy and consent to background checks
                  as required for youth safety programs.
                </label>
              </div>
              <div className="md:col-span-2 mt-4">
                <button
                  className="w-full h-14 bg-[#0DA6F2] text-white font-black text-lg rounded-xl transition-all hover:bg-[#0DA6F2]/90 hover:shadow-lg cursor-pointer"
                  type="submit"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
