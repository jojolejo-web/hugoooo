export default function Contact() {
  return (
    <section className=" bg-[linear-gradient(180deg,#11191f,#101f2b)] flex flex-col gap-12 items-center py-44 ">
      <h1 className="uppercase font-semibold text-2xl tracking-[2px] text-[#fff0de]">
        Contactez moi !
      </h1>

      <form
        action=""
        className="flex flex-col items-center gap-16 border border-[#11191f] bg-[#101f2b] rounded-2xl shadow-[0_0_5px_0_#bbd3eb40] p-8   w-full max-w-5xl "
      >
        <label className="flex flex-col gap-2 text-[#FFF0DE] text-xl font-normal leading-7 w-full">
          Nom
          <input
            type="text"
            className="border-[#bbd3eb] border-[0.5px] rounded-2xl p-6 font-semibold text-[#7A8389] bg-[#11191f] "
            placeholder="Écrivez votre nom..."
          />
        </label>

        <label className="flex flex-col gap-2 text-[#FFF0DE] text-xl font-normal leading-7 w-full">
          E-mail
          <input
            type="email"
            className="border-[#bbd3eb] border-[0.5px] rounded-2xl p-6 font-semibold text-[#7A8389] bg-[#11191f] "
            placeholder="Écrivez votre E-mail..."
          />
        </label>

        <label className="flex flex-col gap-2 text-[#FFF0DE] text-xl  font-normal leading-7 w-full">
          Message
          <textarea
            className="border-[#bbd3eb] border-[0.5px] h-60  rounded-2xl p-6 font-semibold text-[#7A8389] bg-[#11191f] "
            placeholder="Écrivez votre message..."
          />
        </label>

        <label className="flex items-center gap-2 text-white text-xl font-normal w-full">
          <input type="checkbox" className="peer sr-only" />
          <span
            className="inline-block size-7 rounded-sm border border-[#bbd3eb] bg-[#bbd3eb40] transition-colors bg-center bg-no-repeat peer-checked:bg-[#bbd3eb] peer-checked:bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cpath%20d=%27M20%206L9%2017l-5-5%27%20stroke=%27%23101f2b%27%20stroke-width=%273%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27/%3E%3C/svg%3E')] peer-checked:bg-size-[18px_18px]  "
            aria-hidden
          />
          J'accepte les <span className="font-semibold">Conditions</span>
        </label>

        <button className=" py-4 px-64 bg-[#EE690B] border-[0.5px] border-[#EE690B] shadow-[0_0_5px_0_#EE690B] rounded-2xl text-white font-bold text-2xl">Envoyer</button>
      </form>
    </section>
  );
}
