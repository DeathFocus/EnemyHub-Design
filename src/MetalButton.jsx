import React,{useRef} from 'react';
import {useButton} from 'react-aria';
export function MetalButton({children,variant='graphite',className='metal-action',radius,height,onPress,isDisabled=false,style,...props}){
 const ref=useRef(null);const {buttonProps}=useButton({...props,isDisabled,onPress},ref);
 return <button {...props} {...buttonProps} ref={ref} type={props.type||'button'} className={className} data-metal={variant} style={{...style,...(radius==null?{}:{'--button-radius':radius+'px'}),...(height==null?{}:{'--button-height':height+'px'})}}>{children}</button>
}
