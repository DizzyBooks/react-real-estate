import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectTrigger,
  MultiSelectValue,
} from "@/components/ui/multi-select";
import { zodResolver } from "@hookform/resolvers/zod";
import { SearchIcon } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const formSchema = z.object({
  keyword: z.string(),
  status: z.tuple([z.string().min(1), z.string().optional()]),
  type: z.array(z.string()).min(1, {
    error: "Please select at least one item",
  }),
  bedrooms: z.string().min(1),
  bathrooms: z.number(),
  min_area: z.number(),
  max_area: z.number(),
  cities: z.string(),
  areas: z.string(),
  property_id: z.string(),
});

type IHeroSectionPropertyForm = z.infer<typeof formSchema>;

const HeroSectionPropertyForm = () => {
  const form = useForm<IHeroSectionPropertyForm>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });

  return (
    <>
      {/* <App /> */}

      <div>
        <Form {...form}>
          <form action="">
            <div className=" grid grid-rows-2 ">
              <div className=" grid row-span-1 grid-cols-6 ">
                <FormField
                  control={form.control}
                  name="keyword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel></FormLabel>
                      <FormControl>
                        {/* <SearchIcon /> */}
                        <Input
                          placeholder={`Enter Keyword ...`}
                          type="string"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <MultiSelect >
                  <MultiSelectTrigger className="w-full max-w-[400px]">
                    <MultiSelectValue placeholder="Select frameworks..." />
                  </MultiSelectTrigger>
                  <MultiSelectContent>
                    <MultiSelectGroup>
                      <MultiSelectItem value="next.js">Next.js</MultiSelectItem>
                      <MultiSelectItem value="sveltekit">
                        SvelteKit
                      </MultiSelectItem>
                      <MultiSelectItem value="astro">Astro</MultiSelectItem>
                      <MultiSelectItem value="vue">Vue.js</MultiSelectItem>
                    </MultiSelectGroup>
                  </MultiSelectContent>
                </MultiSelect>
                <FormField
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel></FormLabel>
                    </FormItem>
                  )}
                />
                <FormField
                  name="bedrooms"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel></FormLabel>
                    </FormItem>
                  )}
                />
                <FormField
                  name="bathrooms"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel></FormLabel>
                    </FormItem>
                  )}
                />
              </div>
              <div className=" grid row-span-1 grid-cols-6 ">
                <FormField
                  name="min_area"
                  render={({ field }) => <div></div>}
                />
              </div>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
};

export default HeroSectionPropertyForm;

const App = () => {
  return (
    <form className="bg-white text-gray-500 rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto">
      <div>
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-800"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
            />
          </svg>
          <label htmlFor="destinationInput">Destination</label>
        </div>
        <input
          list="destinations"
          id="destinationInput"
          type="text"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
          placeholder="Type here"
          required
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-800"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
            />
          </svg>
          <label htmlFor="checkIn">Check in</label>
        </div>
        <input
          id="checkIn"
          type="date"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-800"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
            />
          </svg>
          <label htmlFor="checkOut">Check out</label>
        </div>
        <input
          id="checkOut"
          type="date"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
        />
      </div>

      <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
        <label htmlFor="guests">Guests</label>
        <input
          min={1}
          max={4}
          id="guests"
          type="number"
          className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16"
          placeholder="0"
        />
      </div>

      <button className="flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1">
        <svg
          className="w-4 h-4 text-white"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
          />
        </svg>
        <span>Search</span>
      </button>
    </form>
  );
};
