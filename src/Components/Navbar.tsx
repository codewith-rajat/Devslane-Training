import { type FC } from "react"


const Navbar: FC = () => {
    return (
        <div className='h-16 border border-gray-200 flex items-center'>
            <div className='ml-35 text-xl font-medium'>
                XTodo
            </div>
        </div>
    );
};

export default Navbar;