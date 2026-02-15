import Link from "next/link";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import courseData from "../data/music_courses.json";
import { BackgroundGradient } from "./ui/background-gradient";

// define types
interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
}

function FeaturedCourses() {
  // filter data take those data that isFeatured are true....
  const featuredCourses = courseData.courses.filter(
    (course: Course) => course.isFeatured,
  );
  return (
    <div className="py-12 bg-[#111]">
      <div>
        <div className="text-center">
          <h2 className="text-base text-teal-600 font-semibold md:text-3xl mb-4 tracking-wide uppercase">
            FEATURED COURSES
          </h2>
          <p className="mt-2 text-3xl leading-8 md:text-5xl font-extrabold  text-white sm:text-4xl">
            Learn With the Best
          </p>
        </div>
      </div>
      {/* card */}
      <div className="mt-20 mx-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
          {/* map featured courses */}
          {featuredCourses.map((course: Course) => (
            <div key={course.id} className="flex justify-center ">
              <BackgroundGradient className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm">
                <div className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow">
                  <p className="text-lg font-bold  sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
                    {course.title}
                  </p>
                  <p className="text-md text-neutral-600 dark:text-neutral-400 flex-grow">
                    {course.description}
                  </p>
                  <Link className="mt-3 py-2 px-4 active:scale-95 bg-gray-700 border rounded-full" href={`/courses/${course.slug}`}>Learn More</Link>
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>
      </div>
      {/* button */}

      <div className="m-20 flex justify-center text-center">
        <Link href={"/courses "}>
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            className="dark:bg-black text-lg bg-white active:scale-95 text-black cursor-pointer dark:text-white flex items-center space-x-2"
          >
            <span>View all courses</span>
          </HoverBorderGradient>
        </Link>
      </div>
    </div>
  );
}

export default FeaturedCourses;
