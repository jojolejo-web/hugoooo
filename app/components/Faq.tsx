import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Faq() {
  return (
    <section className="flex flex-col items-center px-42 py-12 bg-[linear-gradient(180deg,#0b1014,#101f2b)] border-[#BBD3EB40] border">
      <div className="max-w-2xl w-full">
        <h2 className="font-bold text-3xl tracking-[2px] text-[#fff0de] ">
          FAQ
        </h2>
        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          className="text-white w-full"
        >
          <AccordionItem value="item-1" className="w-full">
            <AccordionTrigger className="w-full">Lorem ipsum dolor sit amet</AccordionTrigger>
            <AccordionContent className="w-full">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam
                quaerat ullam soluta accusantium reprehenderit enim provident in
                amet nesciunt molestiae!
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="w-full">
            <AccordionTrigger className="w-full">Lorem ipsum dolor sit amet</AccordionTrigger>
            <AccordionContent className="w-full">
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet
                rem, explicabo expedita fuga id possimus veniam? At
                exercitationem atque voluptas.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="w-full">
            <AccordionTrigger className="w-full">Lorem ipsum dolor sit amet</AccordionTrigger>
            <AccordionContent className="w-full">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Reprehenderit molestiae asperiores minus quasi et quod dolores
                aperiam earum accusamus sequi!
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
