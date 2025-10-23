import { useMutation, useQuery } from "@apollo/client";
import { MdLogout } from "react-icons/md";
import { Link } from "react-router-dom";
import { GET_AUTHENTICATED_USER } from "../../graphql/queries/user.query";
import { LOGOUT } from "../../graphql/mutations/user.mutation";

const Header = () => {
	
	// const { data } = useQuery(GET_TRANSACTION_STATISTICS);
	const { data: authUserData } = useQuery(GET_AUTHENTICATED_USER);
// console.log("data",authUserData.authUser.name)
	const [logout, { loading, client }] = useMutation(LOGOUT, {
		refetchQueries: ["GetAuthenticatedUser"],
	});
	const handleLogout = async () => {
		try {
			await logout();
			client.resetStore();
		} catch (error) {
			console.error("Error logging out:", error);
			toast.error(error.message);
		}
	};
	return (
		<div className='mb-10 relative'>
<div>

			<div className="  flex justify-between  items-center p-4 gap-4">
				<div className="flex items-center gap-4 text-xl font-serif ">

				
			<img
						src={authUserData?.authUser.profilePicture}
						className='w-9 lg:w-11 lg:h-11 h-9 rounded-full border cursor-pointer'
						alt='Avatar'
						/>
						<h4 className="bg-gradient-to-r  text-transparent bg-clip-text from-pink-600 via-indigo-500 to-pink-400 ">{authUserData?.authUser?.name}</h4>
</div>


					{!loading && <div onClick={handleLogout} className="flex gap-3 items-center justify-center border border-[#0cbde0] px-5 py-2 rounded-lg cursor-pointer bg-[#0cbde0]"> <MdLogout className='mx-2 w-5 h-5 cursor-pointer '  /> <span>Logout</span></div>}
					{/* loading spinner */}
					{loading && <div className='w-6 h-6 border-t-2 border-b-2 mx-2 rounded-full animate-spin'></div>}
			</div>
						</div>
			<h1 className='md:text-6xl text-5xl lg:text-8xl font-bold text-center  relative z-50  pt-20 bg-gradient-to-r  text-transparent bg-clip-text from-pink-600 via-indigo-500 to-pink-400 '>
				Expense <Link to='/'>Tracker</Link>
			</h1>
			<div className='relative mb-10 w-1/2 mx-auto hidden md:block'>
				{/* Gradients */}
				<div className='absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm' />
				<div className='absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4' />
				<div className='absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm' />
				<div className='absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4' />
			</div>

		</div>
	);
};
export default Header;
