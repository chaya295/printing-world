import React from 'react';
import { useParams } from 'react-router-dom';
import CurrentSticker from './currentItem/CurrentSticker'; // עדכן את הנתיב בהתאם
import CurrentBranding from './currentItem/CurrentBranding'; // עדכן את הנתיב בהתאם
import CurrentSouvenirs from './currentItem/CurrentSouvenirs'; // עדכן את הנתיב בהתאם
import CurrentBooklet from './currentItem/CurrentBooklet'; // הנח שיש קומפוננטה כזו
import CurrentEatingPage from './currentItem/CurrentEatingPage'; // הנח שיש קומפוננטה כזו
import CurrentTransparents from './currentItem/CurrentTransparents'; // הנח שיש קומפוננטה כזו
import CurrentInvitation from './currentItem/CurrentInvitation'; // הנח שיש קומפוננטה כזו

export default function CurrentItemRouter() {
  const { category } = useParams();

  if (category === "stickers") {
    return <CurrentSticker />;
  }
  if (category === "branding") {
    return <CurrentBranding />;
  }
  if (category === "souvenirs") {
    return <CurrentSouvenirs />;
  }
 
  if (category === "booklets") {
    return <CurrentBooklet />;
  }
  if (category === "eatingPage") {
    return <CurrentEatingPage />;
  }
  if (category === "transparents") {
    return <CurrentTransparents />;
  }
  return <CurrentInvitation />;
}

