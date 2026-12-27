'use client'
import Logo from "@/Components/Common/Logo";
import { useState } from "react";
import { MdPerson, MdEvent } from "react-icons/md";
import { GrLinkNext } from "react-icons/gr";
import type { Role } from "@/redux/features/auth/authApi";
import { useRouter } from "next/navigation";


const Page = () => {
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const navigate = useRouter();

    const handleGoNext = () => {
        if (selectedRole) {
            navigate.push(`/signup?role=${selectedRole}`);
        }
    };

    return (
        <div className="h-screen  bg-gradient-to-b from-[#f9f5ff] to-[#b6a7ca]">
            {/* Logo Section */}
            <div className="pt-10 text-center text-brand md:pl-10 md:text-left"><Logo /></div>

            {/* Sign Up Section */}
            <div className="mt-10 text-center">
                <h2 className="text-3xl font-semibold text-gray-900">Sign Up</h2>
                <p className="text-gray-500 my-2">Select Your Role to Signup</p>
            </div>

            {/* Role Selection Cards */}
            <div className="flex justify-center mt-10">
                <div className="mt-6 space-y-4 w-96 ">
                    {/* Customer card */}
                    <div
                        className={`relative flex items-center p-5 bg-[#553283] text-white rounded-xl cursor-pointer transition-all duration-300 ${selectedRole === "customer" ? "ring-4 ring-purple-400" : ""
                            }`}
                        onClick={() => setSelectedRole("customer")}
                    >
                        <div className="min-w-12 h-12 bg-white rounded-full flex items-center justify-center">
                            <MdPerson className="text-green-500 text-xl" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold">Customer</h3>
                            <p className="text-sm text-gray-200">Choose seats and buy tickets</p>
                        </div>
                        <input
                            type="checkbox"
                            className="absolute right-5 w-5 h-5"
                            checked={selectedRole === "customer"}
                            readOnly
                        />
                    </div>
                    {/* Organizer card */}
                    <div
                        className={`relative flex items-center p-5 bg-[#553283] text-white rounded-xl cursor-pointer transition-all duration-300 ${selectedRole === "organizer" ? "ring-4 ring-purple-400" : ""
                            }`}
                        onClick={() => setSelectedRole("organizer")}
                    >
                        <div className="min-w-12 h-12 bg-white rounded-full flex items-center justify-center">
                            <MdEvent className="text-green-500 text-2xl" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold">Organizer</h3>
                            <p className="text-sm text-gray-200">See the sales of your events</p>
                        </div>
                        <input
                            type="checkbox"
                            className="absolute right-5 w-5 h-5"
                            checked={selectedRole === "organizer"}
                            readOnly
                        />
                    </div>
                    <div>
                        <button onClick={handleGoNext} className="w-full p-2 bg-[#553283] mt-10 font-semibold text-white rounded-md flex items-center justify-center cursor-pointer">Go Next <GrLinkNext className="ml-2 text-xl" /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;
