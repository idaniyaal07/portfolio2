import React from "react";

import { skills } from "@/data";
import { Button } from "./ui/moving-border";

const Skills = () => {
  return (
    <div className="py-20 w-full" id="skills">
      <h1 className="font-bold text-4xl md:text-5xl text-center">
        <span className="text-purple">Skills</span>
      </h1>

      <div className="w-full mt-12 flex flex-wrap justify-center gap-10">
        {skills.map((skill) => (
          <Button
            key={skill.id}
            duration={Math.floor(Math.random() * 10000) + 10000}
            borderRadius="1.75rem"
            style={{
              background: "rgb(4,7,29)",
              backgroundColor:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem* 0.96)`,
            }}
            className="w-full max-w-sm lg:max-w-xs xl:max-w-sm text-black dark:text-white border-neutral-200 dark:border-slate-800"
          >
            <div className='flex flex-col items-center p-3 py-6 md:p-5 lg:p-10 gap-4'>
              <img src={skill.thumbnail} alt={skill.title} className='w-16 md:w-20 lg:w-24' />
              <div className='text-center'>
                <h1 className='text-xl md:text-2xl font-bold mb-2'>
                  {skill.title}
                </h1>
                <p className='text-white-100 mb-4 font-semibold text-sm md:text-base'>
                  {skill.desc}
                </p>
                <div className='flex flex-wrap justify-center gap-2'>
                  {skill.technologies.map((tech, index) => (
                    <span 
                      key={index}
                      className='bg-purple/20 text-purple px-2 py-1 rounded-full text-xs md:text-sm font-medium'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  )
}

export default Skills