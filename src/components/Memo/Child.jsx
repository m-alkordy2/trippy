import React, { memo } from 'react'

const Child = () => {
    console.log("hello from child")
    return (
        <div>
            hello from child
        </div>
    )
}

export default memo(Child)
