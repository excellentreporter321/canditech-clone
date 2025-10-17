import { VIDEO_QUESTION_STEP } from "../../../config/config";

export default function AnalysisTab({detail}: any) {
  return (
    <div>
      {
        detail.questions.map((value: any, index: number) => {
          if (value.stepName != VIDEO_QUESTION_STEP) {
            return (
              <div key={index}>
                <h2 className="flex flex-col sm:flex-row sm:items-center font-medium gap-2 mb-4 text-sm sm:text-base">
                  <div className="flex items-center justify-center w-7 h-7 rounded-full border-2 text-base font-normal bg-[#6c5ce7] text-white border-[#6c5ce7] shrink-0">
                    {index + 1}
                  </div>
                  <span className="mt-2 sm:mt-0">
                    {detail.questions[index].question[0]}
                  </span>
                </h2>
                <div className="pb-14 md:pl-10">
                  <textarea
                    className="bg-red w-full h-60 p-3 sm:p-4 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-1 focus:ring-[#6c5ce7] resize-none"
                    placeholder="Type your response..."
                    name="q2"
                    required
                  />
                </div>
              </div>
            )
          } else {
            return (
              <div key={index}>
                <h2 className="flex flex-col sm:flex-row sm:items-center font-medium gap-3 mb-4 text-base md:text-lg sm:text-sm">
                  <div className="flex items-center justify-center w-7 h-7 rounded-full border-2 text-base font-normal bg-[#6c5ce7] text-white border-[#6c5ce7] shrink-0">
                    {index + 1}
                  </div>
                  <span className="mt-2 sm:mt-0">
                    {detail.questions[index].question[0]}
                  </span>
                </h2>
                <div className="space-y-2 sm:space-y-3 text-gray-500 pb-14 md:pl-10">
                  {detail.questions[index].choices.map((option: any, idx: number) => (
                    <label
                      key={idx}
                      className="flex items-center space-x-2 text-[14px] sm:text-[15px]"
                    >
                      <input
                        type="radio"
                        name="q3"
                        value={option}
                        className="peer accent-[#6c5ce7] w-4 h-4 focus:ring-[#6c5ce7] shrink-0"
                      />
                      <span className="peer-checked:text-pink-500 transition-colors">{option}</span>
                    </label>
                  ))}
                </div>
              </div>        
            )
          }
        })
      }
    </div>
  );
}
