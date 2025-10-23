const GridBackground = ({ children }) => {
	return (
		<div className='w-full bg-black text-white bg-grid-white/[0.2] relative min-h-[100vh]'>
			<div className='absolute pointer-events-none inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] -z-10'></div>
			{children}
		</div>
	);
};
export default GridBackground;
