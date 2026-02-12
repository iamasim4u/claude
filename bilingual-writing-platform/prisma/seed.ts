import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // English Poem
  const englishPoem = await prisma.work.upsert({
    where: { slug: "the-distant-shore" },
    update: {},
    create: {
      type: "poem",
      language: "en",
      title: "The Distant Shore",
      slug: "the-distant-shore",
      description:
        "A meditation on longing and the spaces between what we hold and what we release.",
      published: true,
      sections: {
        create: [
          {
            title: "The Distant Shore",
            slug: "the-distant-shore",
            orderIndex: 0,
            published: true,
            content: `I stand where the water meets the sand,
where the tide erases what my fingers planned.
The horizon bends beneath the weight of light,
and I am small — a whisper held by night.

There is a shore I cannot name,
a place that knew me before I came.
It calls in salt, in wind, in ache,
in every silence I refuse to break.

I have carried stones across the years,
each one a word I traded for my fears.
But here the ocean asks for nothing more
than the courage to forget the shore.

So I stand, and let the water take
the careful borders I was taught to make.
And somewhere past the farthest line,
I find a stillness that was always mine.`,
          },
        ],
      },
    },
  });

  // Arabic Poem
  const arabicPoem = await prisma.work.upsert({
    where: { slug: "qamar-al-ghurba" },
    update: {},
    create: {
      type: "poem",
      language: "ar",
      title: "قمر الغربة",
      slug: "qamar-al-ghurba",
      description: "قصيدة عن الحنين إلى الوطن والذكريات التي تسكن القلب رغم المسافات.",
      published: true,
      sections: {
        create: [
          {
            title: "قمر الغربة",
            slug: "qamar-al-ghurba",
            orderIndex: 0,
            published: true,
            content: `يا قمرَ الغربةِ هل تذكرُني
حين كنتُ طفلاً أرقبُ السماء
كانت النجومُ تحكي لي حكايات
عن بلادٍ بعيدةٍ وأصدقاء

أمشي في شوارعَ لا تعرفُ اسمي
والريحُ تحملُ عطرَ الياسمين
من حارةٍ تركتُها خلف البحار
ومن زمانٍ كان فيه اليقين

يا غربةً علّمتِني أنّ الوطن
ليس ترابًا فحسب بل هو صوت
أمي وهي تنادي من بعيد
ورائحةُ الخبزِ في ليالي الشتاء

سأعودُ يومًا — هذا ما أقول
لنفسي كلّ ليلةٍ قبل المنام
وأعلمُ أنّ العودةَ قد لا تكون
لكنّ الحلمَ يكفيني ما دام`,
          },
        ],
      },
    },
  });

  // English Novel with 3 chapters
  const novel = await prisma.work.upsert({
    where: { slug: "the-last-cartographer" },
    update: {},
    create: {
      type: "novel",
      language: "en",
      title: "The Last Cartographer",
      slug: "the-last-cartographer",
      description:
        "In a world where maps have begun to erase themselves, one woman holds the last atlas that still remembers. A story about memory, place, and the lines we draw to find our way home.",
      published: true,
      sections: {
        create: [
          {
            title: "Chapter 1: The Vanishing Lines",
            slug: "chapter-1-the-vanishing-lines",
            orderIndex: 0,
            published: true,
            content: `The first map erased itself on a Tuesday.

Elara noticed it during her morning inspection of the archive — a coastline that had been ink-solid the night before was now a ghost, a faint suggestion of land where certainty once lived. She pressed her fingertip to the vellum and felt nothing. No ridge of dried ink. No texture. Just smooth, pale skin where a continent's edge had been.

"That's not possible," she said to the empty room, though she had stopped believing in impossible things years ago.

The Archive of Known Places occupied the top three floors of a limestone building in the old quarter. It held 14,000 maps, some dating back six centuries, each one catalogued by Elara's predecessors with a devotion that bordered on religious. She was the last in the line — the last Cartographer, a title that had once commanded respect and now mostly prompted confused looks.

She pulled the map from its drawer and carried it to the light table. Under magnification, the erasure was clean. Not faded, not water-damaged, not worn by time. The ink was simply *absent*, as if the coastline had decided it no longer wished to be remembered.

By Thursday, three more maps had lost their borders.

---

Elara lived alone above a bakery on Meridian Street, in a flat so small that her desk touched her bed and her bookshelf served as a wall. She didn't mind. Space was a luxury for people who needed room to move; Elara only needed room to think.

She spread her personal atlas across the desk — the one her grandmother had given her, hand-bound in leather the color of dark tea. Every page was intact. Every line held firm. She traced the familiar routes with her finger: the river that split the capital, the mountain pass her grandmother had walked as a girl, the coast where Elara had first seen the sea.

"You're still here," she whispered, as if the atlas might answer.

It didn't. But the lines remained, and for now, that was enough.`,
          },
          {
            title: "Chapter 2: The Blank Territories",
            slug: "chapter-2-the-blank-territories",
            orderIndex: 1,
            published: true,
            content: `The news spread the way all unsettling news does — slowly at first, then all at once.

Within a week, cartographers in seven countries reported the same phenomenon: maps losing their markings. Not all maps, and not in any pattern anyone could discern. Political boundaries vanished from atlases in Geneva. Topographic lines disappeared from survey maps in Kyoto. A 16th-century portolan chart in Lisbon woke up one morning with its wind roses intact but its coastlines gone.

Elara followed the reports from her desk, surrounded by stacks of unaffected maps and a growing sense of dread. She had begun checking the archive twice daily — morning and evening — noting which maps had changed and which held firm. She kept a ledger:

> *March 12: Map 4,271 (Ottoman trade routes, c. 1580) — all land borders erased. Sea routes intact.*
> *March 13: Map 892 (Local survey, Westbridge district, 1923) — unchanged.*
> *March 14: Maps 6,100–6,114 (Alpine series) — mountain ranges absent. Valleys remain.*

The pattern, if there was one, eluded her.

---

On the second Friday, a man came to the archive. He was tall, older than Elara by perhaps a decade, and he wore the kind of coat that suggested he had recently been somewhere cold. He introduced himself as Daan, a researcher from the Institute of Spatial Memory.

"The what?" Elara said.

"We study how places are remembered," he said, without a trace of self-consciousness. "Collectively. Culturally. Through objects."

"Through maps."

"Among other things." He looked around the archive with an expression she recognized — the particular hunger of someone who has spent too long thinking about something and has finally found a room full of evidence. "We believe the erasures are not random."

"I've been tracking them. I haven't found a pattern."

"That's because you're looking at what's disappearing." He set a folder on her desk. "We've been looking at what remains."

Elara opened the folder. Inside were photographs of maps from collections around the world — all partially erased, all marked with a yellow highlighter showing the surviving elements. She studied them for a long moment.

"The personal routes," she said quietly.

Daan nodded. "Trade routes vanish. Political borders vanish. Mountain ranges, coastlines, grids — all going. But the paths people actually walked? The roads between a home and a market, a school and a church, a lover's house and a harbor? Those stay."

Elara looked down at her grandmother's atlas, sitting closed on the corner of her desk. Every line in it was a path someone had walked.

"The maps aren't losing their information," Daan said. "They're losing everything *except* memory."`,
          },
          {
            title: "Chapter 3: The Atlas That Remembers",
            slug: "chapter-3-the-atlas-that-remembers",
            orderIndex: 2,
            published: true,
            content: `They worked together for three weeks, Elara and Daan, mapping the unmapping.

Each morning she would check the archive and update her ledger. Each afternoon he would arrive with new data from the Institute — satellite images showing roads that no longer appeared on GPS, shipping lanes that had vanished from digital charts, air corridors that flight computers could no longer find. The physical world hadn't changed. The *records* of the physical world were changing, as if the earth was slowly withdrawing its permission to be described.

"It's accelerating," Daan said one evening, spreading printouts across the light table. "Last week we lost the borders of forty-three countries. This week, sixty-seven. By next month—"

"Everything drawn by institutions will be gone," Elara finished.

"And after that, everything drawn by individuals. Eventually, even the walked paths."

They sat with that for a moment. Outside, the street was quiet. The bakery below had closed for the night, and the smell of bread still hung in the air — warm, solid, real. A smell that no map had ever captured but every person who lived here would remember.

"There's something I haven't shown you," Elara said.

She went to the small safe behind her desk — the one she had inherited along with the archive — and removed her grandmother's atlas. She set it between them, and Daan's breath caught.

"Every page," he said, turning them slowly. "Every line is intact."

"My grandmother drew these herself. Every map in this book is a place she lived, walked, loved. There's no political boundary in here, no institutional line. It's all memory."

Daan looked up at her. "This might be the last complete atlas in the world."

"I know."

---

That night, alone in her flat, Elara opened the atlas to a blank page at the back — one her grandmother had left empty, perhaps knowing that the story wasn't finished. She picked up a pen.

She drew the street below her window, the one that led to the archive. She drew the path she walked to buy coffee each morning, the bench where she sat to read on Sundays, the corner where the light fell in a way that made her stop, every time, just to look.

She drew her world. Not the world — not the one with borders and grids and official names — but *her* world. The one made of footsteps and habit and attention.

The ink held firm on the page.

Outside, the city slept, and somewhere in the archive below, another map lost its edges. But in the atlas, a new page was being born — drawn by hand, held by memory, refusing to be erased.

Elara kept drawing until dawn.`,
          },
        ],
      },
    },
  });

  console.log("Seeded works:", {
    englishPoem: englishPoem.title,
    arabicPoem: arabicPoem.title,
    novel: novel.title,
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
