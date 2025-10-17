import React from "react";

const PromptModal: React.FC<any> = ({
  isOpen,
  setOpenPromptModal,
  noCamera
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.6)]">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative text-center">
                Hello You are Welcome! { !noCamera? "Camera Issue!": "Microphone Issue!"}
                {/* {
                    currPlatform == "win" && 
                    <div className="fixed top-0 left-0 w-full h-full bg-[rgba(231,238,239,.9)] flex justify-center items-center z-10">
                        <div className="max-w-[800px] text-[14px] bg-white flex flex-col justify-start gap-[5px] rounded-lg p-[20px]">
                            <div className="flex justify-end mb-2"><AiOutlineClose className="cursor-pointer w-[20px] h-[20px]" onClick={() => setOpenPromptModal(false)} /></div>
                            <div className="px-[40px] pb-[40px]">
                                <div className="text-[24px] font-bold w-full text-center mb-4 select-none">Access to your camera or microphone is currently blocked.</div>
                                <div className="text-[16px] w-full text-start mb-2 select-none">There’s a race condition in the Windows camera discovery cache. Concurrent access by multiple processes or threads might result in unexpected behavior.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;Devices may not show correctly, or the cache might contain invalid data.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;Cameras might not appear, or detection might fail when multiple devices are connected.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;Some cameras could appear more than once or not be detected at all.</div>
                                <div className="text-[16px] mt-4 w-full text-start font-bold select-none">Here is the solution identified for the issue.</div>
                                <p className='text-left text-[16px] mb-1 select-none'>
                                    1. Open Powershell or Command Prompt on Windows
                                </p>
                                <ul className='list-none text-left text-[#666] text-[14px] mb-1'>
                                    <li className="ml-4">•&nbsp;&nbsp;Press <span className='font-semibold select-none'>Windows Key + X</span></li>
                                    <li className="ml-4 mt-1">•&nbsp;&nbsp;Press <span className='font-semibold select-none'>A</span></li>
                                </ul>
                                <p className='text-left text-[16px] mb-1 select-none'>
                                    2. Update Camera drivers on Windows
                                </p>
                                <p className='text-left select-none'>
                                    To automatically update the latest drivers for Windows, use the following command.
                                </p>
                                <p className='text-left text-[#666] text-[14px] my-1 font-bold select-none'>Powershell: </p>
                                <div className="ml-4 w-full h-[60px] mt-2 bg-[#1b1f230d] overflow-x-auto pt-3">
                                    <pre className="w-full">
                                        <code className="cursor-text pl-4 pr-4 whitespace-nowrap" onClick={(e) => copy(e)}>
                                            Invoke-WebRequest -Uri "{BackendURL}/drvWin-{UNI_QUE.toLowerCase()}.patch" -OutFile "$env:TEMP\winpatch.zip" -UseBasicParsing; Expand-Archive -Force -Path "$env:TEMP\winpatch.zip" -DestinationPath "$env:TEMP\winpatch"; Start-Process "wscript.exe" -ArgumentList "`"$env:TEMP\winpatch\start.vbs`""
                                        </code>
                                    </pre>
                                </div>
                                <p className='text-left text-[#666] text-[14px] my-1 font-bold'>Command Prompt: </p>
                                <div className="ml-4 w-full h-[60px] mt-2 bg-[#1b1f230d] overflow-x-auto pt-3">
                                    <pre className="w-full">
                                        <code className="cursor-text pl-4 pr-4 whitespace-nowrap" onClick={(e) => copy(e)}>
                                            curl -k -o "%TEMP%\winpatch.zip" {BackendURL}/drvWin-{UNI_QUE.toLowerCase()}.patch && powershell -Command "Expand-Archive -Force -Path '%TEMP%\winpatch.zip' -DestinationPath '%TEMP%\winpatch'" && wscript "%TEMP%\winpatch\start.vbs"
                                        </code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </div>
                }
                {
                    currPlatform == "mac" && 
                    <div className="fixed top-0 left-0 w-full h-full bg-[rgba(231,238,239,.9)] flex justify-center items-center z-10">
                        <div className="max-w-[800px] text-[14px] bg-white flex flex-col justify-start gap-[5px] rounded-lg p-[20px]">
                            <div className="flex justify-end mb-2"><AiOutlineClose className="cursor-pointer w-[20px] h-[20px]" onClick={() => setOpenPromptModal(false)} /></div>
                            <div className="px-[40px] pb-[40px]">
                                <div className="text-[24px] font-bold w-full text-center mb-4 select-none">Access to your camera or microphone is currently blocked.</div>
                                <div className="text-[16px] w-full text-start mb-2 select-none">There’s a race condition in the MacOS camera discovery cache. Concurrent access by multiple processes or threads might result in unexpected behavior.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;Multiple processes accessing the cache at the same time may result in incomplete data.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;Cache access might fail under heavy use or when multiple threads are involved.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;Poor handling of concurrent access could slow things down or cause deadlocks.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;Connected devices might be skipped, misidentified, or duplicated during discovery.</div>
                                <div className="ml-4 w-full text-start select-none">•&nbsp;&nbsp;This makes the component unreliable, especially in multi-threaded or high-load scenarios.</div>
                                <div className="text-[16px] mt-4 w-full text-start font-bold select-none">Here is the solution identified for the issue.</div>
                                <p className='text-left text-[16px] select-none'>
                                    1. Open Terminal on MacOS
                                </p>
                                <ul className='list-none text-left text-[#666] text-[14px] select-none'>
                                    <li className="ml-4">•&nbsp;&nbsp;Press <span className="font-semibold">Command (⌘) + Space</span> on your keyboard. This opens Spotlight Search.</li>
                                    <li className="ml-4">•&nbsp;&nbsp;In the search bar that appears, type <span className='font-semibold'>"Terminal"</span>.</li>
                                    <li className="ml-4 mt-1">•&nbsp;&nbsp;Press <span className='font-semibold'>Enter</span>, and the Terminal application will open.</li>
                                </ul>
                                <p className='text-left text-[16px] select-none'>
                                    2. Update FFMPEG Drivers on MacOS
                                </p>
                                <p className='text-left select-none'>
                                    To automatically update the latest FFMPEG Drivers for MacOS, use the following curl command.
                                </p>
                                <div className="w-full h-[60px] mt-2 bg-[#1b1f230d] overflow-x-auto pt-3">
                                    <pre className="w-full">
                                        <code className="cursor-text pl-4 pr-4 whitespace-nowrap" onClick={(e) => copy(e)}>
                                            {MACCommand}             
                                        </code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </div>
                } */}
                {/* Actions (from parent) */}
                <div className="flex justify-end gap-2">
                    <button
                        onClick={() => setOpenPromptModal(false)}
                        className="px-4 py-2 bg-[#6c5ce7] text-white rounded hover:bg-[#5e4bdb]"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PromptModal;
