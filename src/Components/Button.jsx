import { memo } from 'react';

function Button({children,onClick,className}){
  return <>
    <button 
    onClick={onClick}
    className={'px-3 py-2 text-sm font-medium border shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 mt-5 ' + className}>
        {children}
    </button>
  </>
}

export default memo(Button)