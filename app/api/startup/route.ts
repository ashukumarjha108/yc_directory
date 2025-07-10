// app/api/startup/route.ts
// import { NextRequest, NextResponse } from 'next/server';
// import { writeClient } from '@/sanity/lib/write-client';

// export async function GET() {
//   try {
//     const startup1 = await writeClient.create({
//       _type: 'startup',
//       name: 'BuildCraft',
//       desc: 'A no-code website builder for startups',
//     });

//     const startup2 = await writeClient.create({
//       _type: 'startup',
//       name: 'EcoTrack',
//       desc: 'An app that tracks your daily carbon footprint',
//     });

//     return NextResponse.json({ success: true, startup1, startup2 });
//   } catch (err) {
//     return NextResponse.json({ error: 'Error inserting startups', details: err }, { status: 500 });
//   }
// }


// app/api/startup/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { writeClient } from '@/sanity/lib/write-client';

export async function GET() {
  try {
    const startups = await Promise.all([
      writeClient.create({
        _type: 'startup',
        name: 'BuildCraft',
        desc: 'A no-code website builder for startups',
      }),
      writeClient.create({
        _type: 'startup',
        name: 'EcoTrack',
        desc: 'An app that tracks your daily carbon footprint',
      }),
    ]);

    return NextResponse.json({ success: true, startups });
  } catch (err) {
    return NextResponse.json({ error: 'Error adding startups', details: err }, { status: 500 });
  }
  console.log("STARTUP API CALLED");

}
