import Logo from "@/Components/Common/Logo";
import Link from 'next/link';

const Page = () => {
    return (
        <div className='h-screen bg-gradient-to-b  from-[#f9f5ff] to-[#b6a7ca] '>
            <div className="pt-10 text-center text-brand md:pl-10 md:text-left"><Logo /></div>
            <div className='flex justify-center mt-20'>
                <div className='min-w-80'>
                    <h2 className='text-3xl font-medium text-center'>Forgot Password?</h2>
                    <p className='text-center mt-5 text-gray-600'>Please enter your email address <br /> to reset
                        your password.</p>
                    <div className='mt-5'>
                        <label className='font-semibold' htmlFor="email">Email</label>
                        <input placeholder='Enter your email' className='mt-2 w-full p-2 border border-green-400 rounded-md focus:outline-0 ring-0 bg-white' type="email" name="email" id="email" />
                    </div>
                    <Link href={'/verify-otp'} className='mt-5 block'>
                        <button className='cursor-pointer w-full p-2 bg-green-400 font-semibold text-white rounded-md'>Send OTP</button>
                    </Link>
                </div>
            </div>
        </div >
    );
}

export default Page;
