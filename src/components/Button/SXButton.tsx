//**********************************
// Page        : Custom Button 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState, startTransition, useCallback } from 'react';

//DevExtreme
import { Button, type ButtonTypes } from 'devextreme-react/button';
import { LoadIndicator } from "devextreme-react/load-indicator";
import notify from 'devextreme/ui/notify';

//Types
import { SXButtonProps } from '@/components/Button/SXButton.d';

const SXButton = (props: SXButtonProps) => {
    const { buttonKey, buttonText, buttonIcon, onButtonAction, className, disabled = false, onClick, children, ...rest } = props;

    const [blockedButtons, setBlockedButtons] = useState<boolean>(false);
    const handleButtonClick = useCallback(async (e: any) => {
        if (blockedButtons) return;

        try {
            setBlockedButtons(true);
            await onButtonAction?.(e, buttonKey, buttonText);
            await onClick?.(e);
        }
        catch (ex) {

        }
        finally {
            startTransition(() => {
                setBlockedButtons(false);
            });
        }
    }, [blockedButtons, onButtonAction, buttonKey, buttonText, onClick]);

    return (
        <Button
            className={className}
            text={buttonText}
            icon={buttonIcon}
            type="normal"
            onClick={handleButtonClick}
            disabled={(disabled || blockedButtons) ? true : false}
            style={{
                ...(disabled || blockedButtons ? {
                    opacity: 0.8,
                } : {}), // disabled 시 연하게
                cursor: (disabled || blockedButtons) ? "not-allowed" : "pointer",
            }}

            {...rest}
        />
    );
}

export default SXButton;
