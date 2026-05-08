import React, { useEffect } from 'react';
import { getCalApi } from "@calcom/embed-react";
import { salonConfig } from '../config/salonConfig';

export const CalComEmbed = () => {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({"namespace": salonConfig.calComNamespace});
      cal("ui", {
        "styles": {
          "branding": {
            "brandColor": `hsl(${salonConfig.primaryColor})`
          }
        },
        "hideEventTypeDetails": false,
        "layout": "month_view"
      });
    })();
  }, []);

  return null; // purely functional component to load script
};