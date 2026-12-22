import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_IC_INTERNET_NOTE: SubtopicNote = {
  subtopicName: "Internet, intranet, e-mail and conferencing",
  title: "Internet, intranet, e-mail and conferencing",
  oneLineDefinition:
    "How computers are joined: network sizes, the Internet against an intranet and an extranet, packet switching, IP and MAC addresses, wireless links, the cloud, and the web's own tools such as blogs, e-mail attachments and web conferencing.",
  whyItMatters:
    "18 questions, from 15 of the 20 shifts, all but one easy. The shifts ask for networks in order of the area they cover, what an intranet or extranet is, how packet switching moves a message, the bit lengths of IPv4, IPv6 and MAC addresses, Bluetooth against Wi-Fi, the advantages of cloud storage, and what a blog, wiki, podcast, hypertext or MIME is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnicin-networks",
      name: "Network types and packet switching",
      intuition:
        "Networks grow outward from one person to the whole world, and on all of them a message travels as small packets that find their own way.",
      definition:
        "- By the area they cover, from smallest to largest: **PAN** (personal, a few metres round one person), **LAN** (local, a building or campus), **MAN** (metropolitan, a city), **WAN** (wide, countries and continents, often over rented telecom lines).\n" +
        "- The **Internet** is the worldwide public network of networks. An **intranet** is a **private** network inside an organisation that uses Internet protocols and tools, lying wholly inside its trusted area under its own administrators. An **extranet** extends a chosen part of that intranet to **outside partners**. A **flat network**, in the papers' wording, has no layers.\n" +
        "- In **packet switching** a message is cut into packets. Each packet is routed on its own, so packets may take **different routes**, arrive at **different times** and **out of order**; the receiving computer puts them back together. A fixed route for the whole message is **circuit switching**.\n" +
        "- The most stable, fastest network joins devices to a **switch** with **optical fibre** cables. Wireless links suffer interference, and a chain of coaxial cable (a bus) is slow and stops if one link breaks.",
      table: {
        columns: ["Network", "Covers", "Remember"],
        rows: [
          { cells: ["PAN", "A few metres round one person", "Smallest"] },
          { cells: ["LAN", "A building or campus", "Inside one site"] },
          { cells: ["MAN", "A city", "Between LAN and WAN"] },
          { cells: ["WAN", "Countries and continents", "Largest; often leased lines"] },
          { cells: ["Intranet", "One organisation", "Private, uses Internet protocols"] },
          {
            cells: ["Extranet", "An organisation and chosen partners", "Part of the intranet opened to outsiders"],
            pyqExampleId: "de4aee79-0b16-4b10-a893-97bdeecd68af",
            noteAmber: "30 August 2024, Shift 1: flat network, extranet, intranet and Internet matched.",
          },
          { cells: ["Internet", "The whole world", "Public network of networks"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A car maker lets its part suppliers log in to a section of its private company network to check orders, while the rest stays closed to them. What is that section called?",
        steps: [
          "The private company network itself is an intranet.",
          "Opening a chosen part of it to outside partners makes it an extranet.",
        ],
        answer: "An extranet",
      },
      practiceSet: [
        { prompt: "Is the Internet a public or a private network?", answer: "Public: the worldwide network of networks." },
        { prompt: "Do all packets of one message follow the same route in packet switching?", answer: "No. Each may take a different route and arrive out of order." },
        { prompt: "What is a private network inside an organisation that uses Internet technology called?", answer: "An intranet." },
        { prompt: "Which cable gives the fastest, most stable network: coaxial or optical fibre?", answer: "Optical fibre." },
      ],
      pyqExampleId: "dc7675fb-4609-4fca-9e48-8b95978b75a9",
      traps: [
        {
          title: "Packets do not keep step",
          body: "Options saying packets always follow the same route, or always arrive together and in order, describe circuit switching. In packet switching neither holds.",
        },
        {
          title: "Intranet is not the Internet",
          body: "'A widely available public network' is the Internet. The intranet is private to one organisation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicin-addresses",
      name: "IP, MAC and web addresses",
      intuition:
        "The IP address says where a device is on the network; the MAC address says which device it is.",
      definition:
        "- An **IPv4** address is **32 bits** long and an **IPv6** address **128 bits**, so an IPv6 address is **4 times** as long.\n" +
        "- A **MAC** (Media Access Control) address is **48 bits** long. It is a **physical** address fixed in the network card, so it is hardware-oriented. An IP address is a **logical** address given by software, so it is software-oriented.\n" +
        "- The **IP address** identifies **where** on the network a device is; the **MAC address** identifies **which device** is connected at a given IP address.\n" +
        "- Every web page has a **URL** (Uniform Resource Locator), its address on the Internet. The **TLD** (top-level domain) is only the last part of a domain name, such as .com. **HTTP** is the protocol that carries pages to the browser, and **DHCP** hands out IP addresses.\n" +
        "- **Authentication** verifies that data comes from a trusted source and works with encryption. **Biometrics** relies on unique human features such as a retina scan or a fingerprint.",
      table: {
        columns: ["Address", "Length", "Identifies"],
        rows: [
          {
            cells: ["IPv4", "32 bits", "Where the device is (logical)"],
            pyqExampleId: "7bf1dd06-61f1-4fe4-a9ce-b20f3a85a1bd",
            noteAmber: "23 August 2024, Shift 1: an IPv6 address is 4 times as long.",
          },
          { cells: ["IPv6", "128 bits", "Where the device is (logical)"] },
          {
            cells: ["MAC", "48 bits", "Which device it is (hardware)"],
            pyqExampleId: "156762a3-0498-41aa-b535-85735ba14bec",
            noteAmber: "22 August 2024, Shift 2: authentication, biometrics, IP and MAC address matched.",
          },
          { cells: ["URL", "Any length", "Where a web page is"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the address https://www.example.org/notes/page1, which part is the top-level domain, and what is the whole string called?",
        steps: [
          "The domain name is www.example.org, and its last part, .org, is the top-level domain.",
          "The whole address of the page, with its protocol and path, is a URL.",
        ],
        answer: ".org is the TLD; the whole string is a URL",
      },
      practiceSet: [
        { prompt: "Which address tells where on the network a device is located, the IP or the MAC address?", answer: "The IP address." },
        { prompt: "What is the full form of URL?", answer: "Uniform Resource Locator." },
        { prompt: "Which protocol hands out IP addresses to devices on a network?", answer: "DHCP." },
        { prompt: "Which security method uses a retina scan?", answer: "Biometrics." },
      ],
      pyqExampleId: "d7d58d57-a0f9-4deb-9057-e799f157792d",
      traps: [
        {
          title: "Bits of the address, not the number of addresses",
          body: "IPv6 is 4 times as long as IPv4 (128 against 32 bits). The number of possible addresses grows far more, but 'times larger' in these papers means the length.",
        },
        {
          title: "MAC is hardware, IP is software",
          body: "Options that swap the two orientations are the planted error in fill-the-blanks items.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicin-wireless",
      name: "Bluetooth, Wi-Fi, mobile data and the cloud",
      intuition:
        "Bluetooth links things next to you, Wi-Fi puts you on a network, and 3G, 4G or 5G reach across a whole region.",
      definition:
        "- **Bluetooth** is a **short-range** link between nearby devices (a smartwatch or wireless headphones to a phone). It allows only a few active devices at once.\n" +
        "- **Wi-Fi** uses radio waves to connect phones and laptops to a network and the **Internet** over short distances, and serves many more users.\n" +
        "- **3G, 4G and 5G** mobile networks are **long-range** and connect a phone to services over the Internet.\n" +
        "- **Neither Bluetooth nor Wi-Fi needs a line of sight**: radio passes through walls. Infrared is the technology that needs one.\n" +
        "- **Cloud storage** is delivered by a cloud service provider. Files can be reached at any time, from any device, wherever there is Internet, and nobody need carry a drive. Its weakness is that it **depends on the Internet**: a slow connection slows every file.",
      table: {
        columns: ["Technology", "Range", "Used for"],
        rows: [
          {
            cells: ["Bluetooth", "Short", "Watch, headphones and other nearby devices"],
            pyqExampleId: "eb841364-78ca-4573-96d8-7c45b6665bc8",
            noteAmber: "3 September 2024, Shift 2: Bluetooth, Wi-Fi and 3G/4G/5G in one paragraph.",
          },
          { cells: ["Wi-Fi", "Short", "Phones and laptops onto the Internet"] },
          { cells: ["3G, 4G, 5G", "Long", "Phone to Internet services anywhere"] },
          {
            cells: ["Cloud storage", "Anywhere with Internet", "Files kept by a provider online"],
            pyqExampleId: "73161b0e-c3e9-42ce-b73d-d67e5af0186d",
            noteAmber: "23 August 2024, Shift 2: a slow connection is a drawback, not an advantage.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student wants to (1) pair earbuds with her phone, (2) join the library network on campus, and (3) use a map app on a highway far from any building. Which wireless technology suits each?",
        steps: [
          "Earbuds next to the phone need a short-range device link: Bluetooth.",
          "Joining a local network and the Internet inside a building: Wi-Fi.",
          "Far from any building, only a long-range mobile network reaches: 4G or 5G.",
        ],
        answer: "(1) Bluetooth, (2) Wi-Fi, (3) 4G or 5G",
      },
      practiceSet: [
        { prompt: "Which has the longer range, Bluetooth or 4G?", answer: "4G." },
        { prompt: "Who delivers cloud storage to its users?", answer: "A cloud service provider." },
        { prompt: "Does cloud storage work well on a slow Internet connection?", answer: "No. Access and downloads become slow." },
        { prompt: "Name one advantage of keeping files in cloud storage.", answer: "They can be opened at any time from any device with Internet, with no drive to carry." },
      ],
      pyqExampleId: "f86ccf47-5b86-4cd7-89a8-3f0b4e4410de",
      traps: [
        {
          title: "Line of sight is a trap both ways",
          body: "Statements that Bluetooth needs a line of sight, or that Wi-Fi does, are both false.",
        },
        {
          title: "The cloud's weakness",
          body: "'No problem on a slow connection' is always the false statement in a list of cloud advantages.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicin-web",
      name: "Blogs, wikis, hypertext, e-mail and web conferencing",
      intuition:
        "Each web tool is defined by who writes it and how it is read: one author or many, text or audio, live or later.",
      definition:
        "- A **blog** is a website of posts in reverse chronological order, usually by one author on a subject: a personal online journal.\n" +
        "- A **wiki** lets many users create and edit web pages through a browser. A **podcast** is a series of audio or video episodes that subscribers download or stream. An **RSS feed** lets users subscribe to a creator's updates. **Tagging** is social bookmarking: labelling a page or photo with descriptive words.\n" +
        "- **Hypertext** is text in which a word links to another page; it organises information as linked nodes. **HTML** is the language used to write web pages.\n" +
        "- **E-mail:** **SMTP** sends mail between servers; **MIME** (Multipurpose Internet Mail Extensions) lets a message carry attachments such as images, audio and video. **FTP** transfers files; **HDMI** is a video cable, not an Internet standard.\n" +
        "- **Web conferencing** uses the Internet, with many participants on their own computers, in **real time**. Participants may leave whenever they wish.",
      table: {
        columns: ["Term", "What it is"],
        rows: [
          { cells: ["Blog", "Posts in reverse time order, usually one author"] },
          {
            cells: ["Wiki", "Pages many users create and edit in a browser"],
            pyqExampleId: "2c3b6dbf-5cb0-4247-840c-7d246bcbe76d",
            noteAmber: "23 August 2024, Shift 1: blogs, podcasts, tagging and wikis matched.",
          },
          { cells: ["Podcast", "A series of audio or video episodes"] },
          { cells: ["RSS feed", "Subscription to a creator's updates"] },
          { cells: ["Tagging", "Labelling a page or photo with descriptive words"] },
          { cells: ["Hypertext", "Text whose words link to other pages"] },
          {
            cells: ["MIME", "Standard for e-mail attachments"],
            pyqExampleId: "65d0dc5f-1ddc-4fc5-91ad-320ee7e853df",
            noteAmber: "4 September 2024, Shift 1.",
          },
          { cells: ["Web conference", "Live meeting over the Internet"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A history department builds a site where every student can add and correct entries on local monuments from a browser. Is this a blog, a wiki or a podcast?",
        steps: [
          "Many users write and edit the same pages in a browser.",
          "That is the defining feature of a wiki; a blog has one main author and a podcast is audio or video.",
        ],
        answer: "A wiki",
      },
      practiceSet: [
        { prompt: "Which Internet standard lets an e-mail carry attachments?", answer: "MIME." },
        { prompt: "What do you call text in which a word opens another page when selected?", answer: "Hypertext." },
        { prompt: "Is web conferencing carried out in real time?", answer: "Yes." },
        { prompt: "Which protocol sends e-mail between mail servers?", answer: "SMTP." },
      ],
      pyqExampleId: "22eb694d-9b62-4f8a-beb5-b108ed136965",
      traps: [
        {
          title: "Hypertext is not HTML",
          body: "HTML is the language a page is written in. Linked text is hypertext.",
        },
        {
          title: "Delegates can leave",
          body: "'Delegates cannot leave the conference once they join' is the false statement about web conferencing.",
        },
      ],
    },
  ],
};
