// data.js - Vocabulary Database for Word Game
const vocabDatabase = [
  //DAY 01
  {
    thai: "ตรวจสอบ ตรวจตรา สืบสวน",
    answers: ["examine", "inspect", "investigate", "probe"],
    details: {
      "examine": "(v.) ตรวจสอบอย่างละเอียด",
      "inspect": "(v.) ตรวจตรา", 
      "investigate": "(v.) สืบสวน",
      "probe": "(v.) สอบสวนลึกลงไป"
    }
  },
  {
    thai: "แสดงให้เห็น บ่งชี้",
    answers: ["indicate"],
    details: {
      "indicate": "(v.) แสดงให้เห็น บ่งชี้"
    }
  },
  {
    thai: "ประเมิน",
    answers: ["evaluate", "assess", "appraise"],
    details: {
      "evaluate": "(v.) ประเมินค่า",
      "assess": "(v.) ประเมินสถานการณ์",
      "appraise": "(v.) ประเมินคุณค่า"
    }
  },
  {
    thai: "มีเหตุผล สมเหตุสมผล",
    answers: ["reasonable", "rational", "logical", "sensible"],
    details: {
      "reasonable": "(adj.) สมเหตุสมผล",
      "rational": "(adj.) มีเหตุผล",
      "logical": "(adj.) เป็นตรรกะ",
      "sensible": "(adj.) รอบคอบ"
    }
  },
  {
    thai: "มีอิทธิพล",
    answers: ["influence"],
    details: {
      "influence": "(v.) มีอิทธิพล"
    }
  },
  {
    thai: "มีแนวโน้มที่จะ",
    answers: ["tend to", "tendency", "likely"],
    details: {
      "tend to": "(v.) มีแนวโน้มที่จะ",
      "tendency": "(n.) แนวโน้ม",
      "likely": "(adj.) น่าจะ"
    }
  },
  {
    thai: "เข้าถึง การเข้าถึง",
    answers: ["access"],
    details: {
      "access": "(v., n.) เข้าถึง การเข้าถึง"
    }
  },
  {
    thai: "เข้าร่วม",
    answers: ["attend"],
    details: {
      "attend": "(v.) เข้าร่วม"
    }
  },
  {
    thai: "โน้มน้าว ชักจูง ทําให้เชื่อ",
    answers: ["convince", "persuade", "induce"],
    details: {
      "convince": "(v.) โน้มน้าวให้เชื่อ",
      "persuade": "(v.) ชักจูง",
      "induce": "(v.) จูงใจ"
    }
  },
  {
    thai: "สนับสนุน",
    answers: ["encourage", "advocate", "endorse"],
    details: {
      "encourage": "(v.) ให้กําลังใจ",
      "advocate": "(v.) สนับสนุน (แนวคิด)",
      "endorse": "(v.) สนับสนุน (อย่างเป็นทางการ)"
    }
  },
  {
    thai: "ไม่สนับสนุน ทําให้หมดกําลังใจ",
    answers: ["discourage"],
    details: {
      "discourage": "(v.) ไม่สนับสนุน ทําให้หมดกําลังใจ"
    }
  },
  {
    thai: "สันนิษฐาน เดา",
    answers: ["assume", "presume"],
    details: {
      "assume": "(v.) สันนิษฐาน",
      "presume": "(v.) ถือเอา"
    }
  },
  {
    thai: "เกี่ยวกับ",
    answers: ["regarding", "concerning"],
    details: {
      "regarding": "(prep.) เกี่ยวกับ",
      "concerning": "(prep.) เกี่ยวกับ"
    }
  },
  {
    thai: "ความปรารถนา ความต้องการ",
    answers: ["desire"],
    details: {
      "desire": "(n.) ความปรารถนา ความต้องการ"
    }
  },
  {
    thai: "ที่เห็นได้ชัด ชัดเจน",
    answers: ["obvious", "apparent", "evident", "distinct"],
    details: {
      "obvious": "(adj.) เห็นได้ชัด",
      "apparent": "(adj.) ปรากฏชัด",
      "evident": "(adj.) มีหลักฐานชัดเจน",
      "distinct": "(adj.) แตกต่างชัดเจน"
    }
  },
  {
    thai: "เกิดจาก เป็นผลมาจาก",
    answers: ["result from"],
    details: {
      "result from": "(phrasal v.) เกิดจาก เป็นผลมาจาก"
    }
  },
  {
    thai: "ทําให้เกิด เป็นผลทําให้",
    answers: ["result in"],
    details: {
      "result in": "(phrasal v.) ทําให้เกิด เป็นผลทําให้"
    }
  },
  {
    thai: "วิเคราะห์",
    answers: ["analyze"],
    details: {
      "analyze": "(v.) วิเคราะห์"
    }
  },
  {
    thai: "ความก้าวหน้า ก้าวหน้า",
    answers: ["progress"],
    details: {
      "progress": "(n., v.) ความก้าวหน้า ก้าวหน้า"
    }
  },
  {
    thai: "การอนุมัติ การอนุญาต",
    answers: ["approval"],
    details: {
      "approval": "(n.) การอนุมัติ การอนุญาต"
    }
  },
  {
    thai: "ปรากฏออกมา",
    answers: ["emerge"],
    details: {
      "emerge": "(v.) ปรากฏออกมา"
    }
  },
  {
    thai: "วิกฤต",
    answers: ["crisis"],
    details: {
      "crisis": "(n.) วิกฤต"
    }
  },
  {
    thai: "สัมพันธ์กัน",
    answers: ["correlate"],
    details: {
      "correlate": "(v.) สัมพันธ์กัน"
    }
  },
  {
    thai: "มีคุณค่า",
    answers: ["valuable"],
    details: {
      "valuable": "(adj.) มีคุณค่า"
    }
  },
  {
    thai: "ซึ่งประเมินค่าไม่ได้",
    answers: ["invaluable"],
    details: {
      "invaluable": "(adj.) ซึ่งประเมินค่าไม่ได้"
    }
  },
  {
    thai: "เข้าใจ",
    answers: ["comprehend"],
    details: {
      "comprehend": "(v.) เข้าใจ"
    }
  },
  {
    thai: "ความภูมิใจ ความหยิ่ง",
    answers: ["pride"],
    details: {
      "pride": "(n.) ความภูมิใจ ความหยิ่ง"
    }
  },
  {
    thai: "เลี้ยงดู",
    answers: ["nurture"],
    details: {
      "nurture": "(v.) เลี้ยงดู"
    }
  },
  {
    thai: "ยอมทําตาม เชื่อฟัง",
    answers: ["comply"],
    details: {
      "comply": "(v.) ยอมทําตาม เชื่อฟัง"
    }
  },
  {
    thai: "ทรัพย์สิน ที่ดิน",
    answers: ["property"],
    details: {
      "property": "(n.) ทรัพย์สิน ที่ดิน"
    }
  },
    // DAY 02
  {
    thai: "มองโลกในแง่ดี",
    answers: ["optimistic"],
    details: {
      "optimistic": "(adj.) มองโลกในแง่ดี"
    }
  },
  {
    thai: "มองโลกในแง่ร้าย", 
    answers: ["pessimistic"],
    details: {
      "pessimistic": "(adj.) มองโลกในแง่ร้าย"
    }
  },
  {
    thai: "ส่งผลกระทบ",
    answers: ["affect"],
    details: {
      "affect": "(v.) ส่งผลกระทบ"
    }
  },
  {
    thai: "เหตุการณ์ สถานการณ์",
    answers: ["situation", "incident", "event", "occasion", "circumstance"],
    details: {
      "situation": "(n.) สถานการณ์",
      "incident": "(n.) เหตุการณ์",
      "event": "(n.) เหตุการณ์สำคัญ",
      "occasion": "(n.) โอกาส, เหตุการณ์พิเศษ",
      "circumstance": "(n.) สภาพการณ์"
    }
  },
  {
    thai: "การเสนอ ข้อเสนอ การขอแต่งงาน",
    answers: ["proposal"],
    details: {
      "proposal": "(n.) การเสนอ ข้อเสนอ การขอแต่งงาน"
    }
  },
  {
    thai: "จัดระเบียบ จัดเตรียม",
    answers: ["organize"],
    details: {
      "organize": "(v.) จัดระเบียบ จัดเตรียม"
    }
  },
  {
    thai: "ในตอนแรก",
    answers: ["initially", "at first"],
    details: {
      "initially": "(adv.) ในตอนแรก",
      "at first": "(phrase.) ในตอนแรก"
    }
  },
  {
    thai: "ในท้ายที่สุด",
    answers: ["eventually"],
    details: {
      "eventually": "(adv.) ในท้ายที่สุด"
    }
  },
  {
    thai: "กระตุ้น ผลักดัน",
    answers: ["urge"],
    details: {
      "urge": "(v.) กระตุ้น ผลักดัน"
    }
  },
  {
    thai: "เหมาะสม",
    answers: ["appropriate", "proper", "suitable", "fitting"],
    details: {
      "appropriate": "(adj.) เหมาะสม",
      "proper": "(adj.) เหมาะสม",
      "suitable": "(adj.) เหมาะสม",
      "fitting": "(adj.) เหมาะสม"
    }
  },
  {
    thai: "การวิจารณ์ การติเตียน",
    answers: ["criticism"],
    details: {
      "criticism": "(n.) การวิจารณ์ การติเตียน"
    }
  },
  {
    thai: "เรื่องราว เหตุการณ์ เรื่องอื้อฉาว",
    answers: ["affair"],
    details: {
      "affair": "(n.) เรื่องราว เหตุการณ์ เรื่องอื้อฉาว"
    }
  },
  {
    thai: "งาน หน้าที่",
    answers: ["task"],
    details: {
      "task": "(n.) งาน หน้าที่"
    }
  },
  {
    thai: "ตามที่เห็น ตามที่รู้ ปรากฏว่า",
    answers: ["apparently"],
    details: {
      "apparently": "(adv.) ตามที่เห็น ตามที่รู้ ปรากฏว่า"
    }
  },
  {
    thai: "สำคัญ จำเป็น",
    answers: ["necessary", "essential", "critical", "crucial", "vital", "imperative", "pivotal"],
    details: {
      "necessary": "(adj.) จำเป็น",
      "essential": "(adj.) สำคัญยิ่ง",
      "critical": "(adj.) สำคัญยิ่ง",
      "crucial": "(adj.) สำคัญยิ่ง",
      "vital": "(adj.) สำคัญต่อชีวิต",
      "imperative": "(adj.) สำคัญยิ่ง",
      "pivotal": "(adj.) ซึ่งเป็นจุดหมุนเวียน"
    }
  },
  {
    thai: "มีประสิทธิภาพ",
    answers: ["efficient", "effective", "productive"],
    details: {
      "efficient": "(adj.) มีประสิทธิภาพ",
      "effective": "(adj.) ได้ผล",
      "productive": "(adj.) มีผลผลิต"
    }
  },
  {
    thai: "เกี่ยวข้อง มีส่วนร่วม",
    answers: ["involve"],
    details: {
      "involve": "(v.) เกี่ยวข้อง มีส่วนร่วม"
    }
  },
  {
    thai: "เล็กน้อย ส่วนน้อย",
    answers: ["minor"],
    details: {
      "minor": "(adj.) เล็กน้อย ส่วนน้อย"
    }
  },
  {
    thai: "ส่วนใหญ่ สำคัญมาก",
    answers: ["major"],
    details: {
      "major": "(adj.) ส่วนใหญ่ สำคัญมาก"
    }
  },
  {
    thai: "ระบุ พิสูจน์",
    answers: ["identify"],
    details: {
      "identify": "(v.) ระบุ พิสูจน์"
    }
  },
  {
    thai: "หลักฐาน",
    answers: ["evidence", "proof"],
    details: {
      "evidence": "(n.) หลักฐาน",
      "proof": "(n.) ข้อพิสูจน์"
    }
  },
  {
    thai: "เผชิญกับ ประสบกับ",
    answers: ["face", "undergo"],
    details: {
      "face": "(v.) เผชิญกับ",
      "undergo": "(v.) ประสบกับ"
    }
  },
  {
    thai: "ประท้วง",
    answers: ["protest"],
    details: {
      "protest": "(v.) ประท้วง"
    }
  },
  {
    thai: "การสาธิต การประท้วง",
    answers: ["demonstration"],
    details: {
      "demonstration": "(n.) การสาธิต การประท้วง"
    }
  },
  {
    thai: "ระดับปริญญาตรี",
    answers: ["undergraduate"],
    details: {
      "undergraduate": "(n.) ระดับปริญญาตรี"
    }
  },
  {
    thai: "อันที่จริง จริงๆแล้ว",
    answers: ["indeed"],
    details: {
      "indeed": "(adv.) อันที่จริง จริงๆแล้ว"
    }
  },
  {
    thai: "อาสาสมัคร",
    answers: ["volunteer"],
    details: {
      "volunteer": "(n.) อาสาสมัคร"
    }
  },
  {
    thai: "เกิดขึ้นใหม่ได้ ทําใหม่ได้",
    answers: ["renewable"],
    details: {
      "renewable": "(adj.) เกิดขึ้นใหม่ได้ ทําใหม่ได้"
    }
  },
  {
    thai: "สถานะ",
    answers: ["status"],
    details: {
      "status": "(n.) สถานะ"
    }
  },
  {
    thai: "น่าตกใจ ไม่น่ายอมรับ",
    answers: ["shocking", "outrageous"],
    details: {
      "shocking": "(adj.) น่าตกใจ",
      "outrageous": "(adj.) ไม่น่ายอมรับ"
    }
  },

  // DAY 03
  {
    thai: "ธรรมดา ทั่วไป",
    answers: ["common", "ordinary"],
    details: {
      "common": "(adj.) ธรรมดา ทั่วไป",
      "ordinary": "(adj.) ธรรมดา"
    }
  },
  {
    thai: "เพิ่มขึ้น ทําให้สูงขึ้น ทําให้มากขึ้น",
    answers: ["increase", "rise", "ascend", "escalate", "elevate", "soar", "surge", "maximize"],
    details: {
      "increase": "(v.) เพิ่มขึ้น",
      "rise": "(v.) เพิ่มขึ้น",
      "ascend": "(v.) ขึ้นสู่ที่สูง",
      "escalate": "(v.) เพิ่มระดับ",
      "elevate": "(v.) ยกขึ้น",
      "soar": "(v.) เพิ่มขึ้นอย่างรวดเร็ว",
      "surge": "(v.) เพิ่มขึ้นอย่างรวดเร็ว",
      "maximize": "(v.) ทำให้มากที่สุด"
    }
  },
  {
    thai: "ลดลง ทําให้ต่ำลง ทําให้น้อยลง", 
    answers: ["decrease", "decline", "descend", "reduce", "diminish", "dwindle", "minimize"],
    details: {
      "decrease": "(v.) ลดลง",
      "decline": "(v.) ลดลง",
      "descend": "(v.) ลงสู่ที่ต่ำ",
      "reduce": "(v.) ลดลง",
      "diminish": "(v.) ลดลง",
      "dwindle": "(v.) ลดลงเรื่อยๆ",
      "minimize": "(v.) ทำให้น้อยที่สุด"
    }
  },
  {
    thai: "ลดลงอย่างรวดเร็ว",
    answers: ["plummet", "plunge", "drop", "dive", "sink"],
    details: {
      "plummet": "(v.) ลดลงอย่างรวดเร็ว",
      "plunge": "(v.) ลดลงอย่างรวดเร็ว",
      "drop": "(v.) ลดลง",
      "dive": "(v.) ลดลงอย่างรวดเร็ว",
      "sink": "(v.) ลดลง"
    }
  },
  {
    thai: "วัตถุประสงค์ เป้าหมาย",
    answers: ["purpose", "objective", "aim", "goal"],
    details: {
      "purpose": "(n.) วัตถุประสงค์",
      "objective": "(n.) เป้าหมาย",
      "aim": "(n.) เป้าหมาย",
      "goal": "(n.) เป้าหมาย"
    }
  },
  {
    thai: "มีอยู่ ปรากฏอยู่",
    answers: ["exist"],
    details: {
      "exist": "(v.) มีอยู่ ปรากฏอยู่"
    }
  },
  {
    thai: "ต้องการ จำเป็นต้อง",
    answers: ["require"],
    details: {
      "require": "(v.) ต้องการ จำเป็นต้อง"
    }
  },
  {
    thai: "การทำงาน หน้าที่",
    answers: ["function"],
    details: {
      "function": "(n.) การทำงาน หน้าที่"
    }
  },
  {
    thai: "เงื่อนไข สภาพ ข้อตกลง",
    answers: ["condition"],
    details: {
      "condition": "(n.) เงื่อนไข สภาพ ข้อตกลง"
    }
  },
  {
    thai: "จิตวิทยา",
    answers: ["psychology"],
    details: {
      "psychology": "(n.) จิตวิทยา"
    }
  },
  {
    thai: "เป็นอันตราย ซึ่งให้โทษ",
    answers: ["harmful", "damaging", "detrimental"],
    details: {
      "harmful": "(adj.) เป็นอันตราย",
      "damaging": "(adj.) ซึ่งให้โทษ",
      "detrimental": "(adj.) เป็นอันตราย"
    }
  },
  {
    thai: "ทบทวน ตรวจสอบ",
    answers: ["review"],
    details: {
      "review": "(v.) ทบทวน ตรวจสอบ"
    }
  },
  {
    thai: "ข้อดี จุดแข็ง",
    answers: ["advantage", "pro"],
    details: {
      "advantage": "(n.) ข้อได้เปรียบ",
      "pro": "(n.) ข้อดี"
    }
  },
  {
    thai: "ข้อเสีย จุดอ่อน",
    answers: ["disadvantage", "con"],
    details: {
      "disadvantage": "(n.) ข้อเสียเปรียบ",
      "con": "(n.) ข้อเสีย"
    }
  },
  {
    thai: "สร้าง ทําให้เกิด",
    answers: ["generate"],
    details: {
      "generate": "(v.) สสร้าง ทําให้เกิด"
    }
  },
  {
    thai: "การตอบสนอง",
    answers: ["response"],
    details: {
      "response": "(n.) การตอบสนอง"
    }
  },
  {
    thai: "มีส่วนช่วยทําให้ ให้",
    answers: ["contribute"],
    details: {
      "contribute": "(v.) มีส่วนช่วยทําให้ ให้"
    }
  },
  {
    thai: "เน้น ให้ความสำคัญ",
    answers: ["emphasize", "highlight"],
    details: {
      "emphasize": "(v.) เน้น",
      "highlight": "(v.) เน้นจุดสำคัญ"
    }
  },
  {
    thai: "ตามที่ อ้างอิงจาก",
    answers: ["according to"],
    details: {
      "according to": "(prep.) ตามที่ อ้างอิงจาก"
    }
  },
  {
    thai: "ควร",
    answers: ["had better"],
    details: {
      "had better": "(modal verb) ควร"
    }
  },
  {
    thai: "ความล้มเหลว",
    answers: ["failure"],
    details: {
      "failure": "(n.) ความล้มเหลว"
    }
  },
  {
    thai: "ต่อต้าน คัดค้าน",
    answers: ["oppose"],
    details: {
      "oppose": "(v.) ต่อต้าน คัดค้าน"
    }
  },
  {
    thai: "มีส่วนร่วม",
    answers: ["participate"],
    details: {
      "participate": "(v.) มีส่วนร่วม"
    }
  },
  {
    thai: "เกี่ยวกับเศรษฐกิจ",
    answers: ["economic"],
    details: {
      "economic": "(adj.) เกี่ยวกับเศรษฐกิจ"
    }
  },
  {
    thai: "ประหยัด ราคาถูก",
    answers: ["economical"],
    details: {
      "economical": "(adj.) ประหยัด ราคาถูก"
    }
  },
  {
    thai: "พี่น้อง",
    answers: ["sibling"],
    details: {
      "sibling": "(n.) พี่น้อง"
    }
  },
  {
    thai: "ปลดปล่อยให้เป็นอิสระ",
    answers: ["liberate"],
    details: {
      "liberate": "(v.) ปลดปล่อยให้เป็นอิสระ"
    }
  },
  {
    thai: "วัดผล มาตรการ",
    answers: ["measure"],
    details: {
      "measure": "(v., n.) วัดผล มาตรการ"
    }
  },
  {
    thai: "กำไร ประโยชน์",
    answers: ["profit"],
    details: {
      "profit": "(n.) กำไร ประโยชน์"
    }
  },
  {
    thai: "บางที อาจจะ",
    answers: ["perhaps"],
    details: {
      "perhaps": "(adv.) บางที อาจจะ"
    }
  },

  // DAY 04
  {
    thai: "เต็มใจ",
    answers: ["willing"],
    details: {
      "willing": "(adj.) เต็มใจ"
    }
  },
  {
    thai: "ตั้งใจ มุ่งหมาย",
    answers: ["intend"],
    details: {
      "intend": "(v.) ตั้งใจ มุ่งหมาย"
    }
  },
  {
    thai: "จูงใจ",
    answers: ["motivate"],
    details: {
      "motivate": "(v.) จูงใจ"
    }
  },
  {
    thai: "แทรกแซง รบกวน ก้าวก่าย",
    answers: ["intervene", "interfere"],
    details: {
      "intervene": "(v.) แทรกแซง",
      "interfere": "(v.) รบกวน ก้าวก่าย"
    }
  },
  {
    thai: "ชอบมากกว่า",
    answers: ["prefer"],
    details: {
      "prefer": "(v.) ชอบมากกว่า"
    }
  },
  {
    thai: "แนะนําให้รู้จัก",
    answers: ["introduce"],
    details: {
      "introduce": "(v.) แนะนําให้รู้จัก"
    }
  },
  {
    thai: "เข้มข้น เครียด",
    answers: ["intense"],
    details: {
      "intense": "(adj.) เข้มข้น เครียด"
    }
  },
  {
    thai: "รับช่วงต่อ เข้าควบคุม",
    answers: ["take over"],
    details: {
      "take over": "(phrasal v.) รับช่วงต่อ เข้าควบคุม"
    }
  },
  {
    thai: "มีความสุข ดีใจ พอใจมาก",
    answers: ["happy", "delighted", "thrilled"],
    details: {
      "happy": "(adj.) มีความสุข",
      "delighted": "(adj.) ดีใจ",
      "thrilled": "(adj.) ตื่นเต้นมาก"
    }
  },
  {
    thai: "เศร้า เศร้าใจ หดหู่",
    answers: ["sad", "miserable", "depressed"],
    details: {
      "sad": "(adj.) เศร้า",
      "miserable": "(adj.) เศร้าใจ",
      "depressed": "(adj.) หดหู่"
    }
  },
  {
    thai: "ที่สามารถทําได้",
    answers: ["capable", "able", "competent"],
    details: {
      "capable": "(adj.) ที่สามารถทําได้",
      "able": "(adj.) ที่สามารถ",
      "competent": "(adj.) ที่มีความสามารถ"
    }
  },
  {
    thai: "เป็นหลัก",
    answers: ["mainly", "primarily", "chiefly"],
    details: {
      "mainly": "(adv.) เป็นหลัก",
      "primarily": "(adv.) เป็นหลัก",
      "chiefly": "(adv.) เป็นหลัก"
    }
  },
  {
    thai: "ความเสี่ยง อันตราย",
    answers: ["risk", "hazard"],
    details: {
      "risk": "(n.) ความเสี่ยง",
      "hazard": "(n.) อันตราย"
    }
  },
  {
    thai: "ความผิดปกติ/ความวุ่นวาย",
    answers: ["disorder"],
    details: {
      "disorder": "(n.) ความผิดปกติ/ความวุ่นวาย"
    }
  },
  {
    thai: "รับทราบ ยอมรับ",
    answers: ["acknowledge"],
    details: {
      "acknowledge": "(v.) รับทราบ ยอมรับ"
    }
  },
  {
    thai: "ปรึกษา",
    answers: ["consult", "confer", "counsel", "advise"],
    details: {
      "consult": "(v.) ปรึกษา",
      "confer": "(v.) ปรึกษาหารือ",
      "counsel": "(v.) ให้คำปรึกษา",
      "advise": "(v.) แนะนำ"
    }
  },
  {
    thai: "สม่ําเสมอ มั่นคง",
    answers: ["consistent"],
    details: {
      "consistent": "(adj.) สม่ําเสมอ มั่นคง"
    }
  },
  {
    thai: "ทําให้ระลึกถึง เตือน",
    answers: ["remind"],
    details: {
      "remind": "(v.) ทําให้ระลึกถึง เตือน"
    }
  },
  {
    thai: "ผลลัพธ์",
    answers: ["outcome"],
    details: {
      "outcome": "(n.) ผลลัพธ์"
    }
  },
  {
    thai: "นิยาม ความหมาย",
    answers: ["definition"],
    details: {
      "definition": "(n.) นิยาม ความหมาย"
    }
  },
  {
    thai: "ที่เกิดขึ้นตลอดเวลา สม่ําเสมอ",
    answers: ["constant"],
    details: {
      "constant": "(adj.) ที่เกิดขึ้นตลอดเวลา สม่ําเสมอ"
    }
  },
  {
    thai: "ที่มีอยู่ ว่างอยู่ ใช้ได้",
    answers: ["available"],
    details: {
      "available": "(adj.) ที่มีอยู่ ว่างอยู่ ใช้ได้"
    }
  },
  {
    thai: "จำเป็นต้องทํา บังคับ",
    answers: ["mandatory", "compulsory", "obligatory"],
    details: {
      "mandatory": "(adj.) บังคับ",
      "compulsory": "(adj.) จำเป็นต้อง",
      "obligatory": "(adj.) จำเป็นต้อง"
    }
  },
  {
    thai: "ความสามารถ",
    answers: ["ability", "capability"],
    details: {
      "ability": "(n.) ความสามารถ",
      "capability": "(n.) ความสามารถ"
    }
  },
  {
    thai: "สังเกตเห็น การแจ้งเตือน",
    answers: ["notice"],
    details: {
      "notice": "(v., n.) สังเกตเห็น การแจ้งเตือน"
    }
  },
  {
    thai: "คาดหวัง คาดการณ์(เพื่อเตรียมรับมือ)",
    answers: ["anticipate"],
    details: {
      "anticipate": "(v.) คาดหวัง คาดการณ์(เพื่อเตรียมรับมือ)"
    }
  },
  {
    thai: "รักษาไว้ คงไว้",
    answers: ["maintain"],
    details: {
      "maintain": "(v.) รักษาไว้ คงไว้"
    }
  },
  {
    thai: "กล่าวหา โทษ",
    answers: ["accuse", "blame", "charge"],
    details: {
      "accuse": "(v.) กล่าวหา",
      "blame": "(v.) โทษ",
      "charge": "(v.) ฟ้องร้อง"
    }
  },
  {
    thai: "รับประกัน",
    answers: ["guarantee"],
    details: {
      "guarantee": "(v.) รับประกัน"
    }
  },
  {
    thai: "ดําเนินต่อไป ดําเนิน",
    answers: ["continue"],
    details: {
      "continue": "(v.) ดําเนินต่อไป ดําเนิน"
    }
  },

  // DAY 05
  {
    thai: "คิดเป็นสัดส่วน อธิบายสาเหตุ",
    answers: ["account for"],
    details: {
      "account for": "(phrasal v.) คิดเป็นสัดส่วน อธิบายสาเหตุ"
    }
  },
  {
    thai: "เนื่องจาก สาเหตุจาก เพราะว่า",
    answers: ["due to", "thanks to", "owing to"],
    details: {
      "due to": "(prep.) เนื่องจาก",
      "thanks to": "(prep.) เนื่องจาก",
      "owing to": "(prep.) เนื่องจาก"
    }
  },
  {
    thai: "เป็นตัวแทน",
    answers: ["represent"],
    details: {
      "represent": "(v.) เป็นตัวแทน"
    }
  },
  {
    thai: "ทศวรรษ (10ปี)",
    answers: ["decade"],
    details: {
      "decade": "(n.) ทศวรรษ (10ปี)"
    }
  },
  {
    thai: "ศตวรรษ (100ปี)",
    answers: ["century"],
    details: {
      "century": "(n.) ศตวรรษ (100ปี)"
    }
  },
  {
    thai: "ดีเยี่ยม ดีเลิศ เยี่ยมยอด",
    answers: ["excellent", "fantastic", "outstanding"],
    details: {
      "excellent": "(adj.) ดีเยี่ยม",
      "fantastic": "(adj.) ดีเลิศ",
      "outstanding": "(adj.) ยอดเยี่ยม"
    }
  },
  {
    thai: "ไม่ดี แย่ เลวร้าย",
    answers: ["terrible", "horrible", "awful", "appalling", "dreadful"],
    details: {
      "terrible": "(adj.) แย่มาก",
      "horrible": "(adj.) น่ากลัว",
      "awful": "(adj.) แย่",
      "appalling": "(adj.) น่ากลัว",
      "dreadful": "(adj.) เลวร้าย"
    }
  },
  {
    thai: "สงสัย ไม่แน่ใจ",
    answers: ["doubtful", "dubious"],
    details: {
      "doubtful": "(adj.) สงสัย",
      "dubious": "(adj.) ไม่แน่ใจ"
    }
  },
  {
    thai: "ชุมชน",
    answers: ["community"],
    details: {
      "community": "(n.) ชุมชน"
    }
  },
  {
    thai: "สถิติ",
    answers: ["statistic"],
    details: {
      "statistic": "(n.) สถิติ"
    }
  },
  {
    thai: "จำนวนหนึ่ง",
    answers: ["a number of"],
    details: {
      "a number of": "(phrase) จำนวนหนึ่ง"
    }
  },
  {
    thai: "จำนวนของ",
    answers: ["a number of"],
    details: {
      "a number of": "(phrase) จำนวนของ"
    }
  },
  {
    thai: "มากจนกระทั่ง",
    answers: ["so...that", "such...that"],
    details: {
      "so...that": "(conj.) มากจนกระทั่ง",
      "such...that": "(conj.) มากจนกระทั่ง"
    }
  },
  {
    thai: "ส่งเสริม สนับสนุน เลื่อนตําแหน่ง",
    answers: ["promote"],
    details: {
      "promote": "(v.) ส่งเสริม สนับสนุน เลื่อนตําแหน่ง"
    }
  },
  {
    thai: "เกิดขึ้น เกิดขึ้น",
    answers: ["occur"],
    details: {
      "occur": "(v.) เกิดขึ้น"
    }
  },
  {
    thai: "อนุมาน สรุปความ",
    answers: ["infer"],
    details: {
      "infer": "(v.) อนุมาน สรุปความ"
    }
  },
  {
    thai: "บอกเป็นนัย",
    answers: ["imply"],
    details: {
      "imply": "(v.) บอกเป็นนัย"
    }
  },
  {
    thai: "มากมาย อุดมสมบูรณ์",
    answers: ["abundant", "abounding", "plentiful"],
    details: {
      "abundant": "(adj.) มากมาย",
      "abounding": "(adj.) อุดมสมบูรณ์",
      "plentiful": "(adj.) มากมาย"
    }
  },
  {
    thai: "ปานกลาง",
    answers: ["moderate"],
    details: {
      "moderate": "(adj.) ปานกลาง"
    }
  },
  {
    thai: "ความเป็นไปได้",
    answers: ["possibility"],
    details: {
      "possibility": "(n.) ความเป็นไปได้"
    }
  },
  {
    thai: "พัฒนา ท่าให้ดีขึ้น",
    answers: ["improve", "develop", "enhance"],
    details: {
      "improve": "(v.) พัฒนา",
      "develop": "(v.) พัฒนา",
      "enhance": "(v.) ทำให้ดีขึ้น"
    }
  },
  {
    thai: "ระดับประเทศ เกี่ยวกับประเทศ",
    answers: ["national"],
    details: {
      "national": "(adj.) ระดับประเทศ เกี่ยวกับประเทศ"
    }
  },
  {
    thai: "ทั่วโลก",
    answers: ["global"],
    details: {
      "global": "(adj.) ทั่วโลก"
    }
  },
  {
    thai: "นโยบาย",
    answers: ["policy"],
    details: {
      "policy": "(n.) นโยบาย"
    }
  },
  {
    thai: "จํากัด",
    answers: ["limit"],
    details: {
      "limit": "(v.) จํากัด"
    }
  },
  {
    thai: "รุนแรง ร้ายแรง",
    answers: ["severe"],
    details: {
      "severe": "(adj.) รุนแรง ร้ายแรง"
    }
  },
  {
    thai: "ท่าให้ใหญ่ใจ ท่าให้ระดับต่างๆลดลง",
    answers: ["depress"],
    details: {
      "depress": "(v.) ท่าให้ใหญ่ใจ ท่าให้ระดับต่างๆลดลง"
    }
  },
  {
    thai: "ขัดจังหวะ",
    answers: ["interrupt"],
    details: {
      "interrupt": "(v.) ขัดจังหวะ"
    }
  },
  {
    thai: "เล็กน้อยเบาบาง บอกเป็นนัย",
    answers: ["subtle"],
    details: {
      "subtle": "(adj.) เล็กน้อยเบาบาง บอกเป็นนัย"
    }
  },
  {
    thai: "อ้างอิง",
    answers: ["cite"],
    details: {
      "cite": "(v.) อ้างอิง"
    }
  },

  // DAY 06
  {
    thai: "ความน่าจะเป็น",
    answers: ["probability"],
    details: {
      "probability": "(n.) ความน่าจะเป็น"
    }
  },
  {
    thai: "สาเหตุ ท่าให้เกิด",
    answers: ["cause"],
    details: {
      "cause": "(n.) สาเหตุ"
    }
  },
  {
    thai: "เกี่ยวข้องกับ สัมพันธ์กัน",
    answers: ["relate to"],
    details: {
      "relate to": "(phrasal v.) เกี่ยวข้องกับ สัมพันธ์กัน"
    }
  },
  {
    thai: "รวมเข้าด้วยกัน",
    answers: ["integrate"],
    details: {
      "integrate": "(v.) รวมเข้าด้วยกัน"
    }
  },
  {
    thai: "แม่นยํา เที่ยงตรง ถูกต้อง",
    answers: ["accurate", "precise", "exact"],
    details: {
      "accurate": "(adj.) ถูกต้อง",
      "precise": "(adj.) แม่นยํา",
      "exact": "(adj.) เที่ยงตรง"
    }
  },
  {
    thai: "เร่งความเร็ว",
    answers: ["accelerate"],
    details: {
      "accelerate": "(v.) เร่งความเร็ว"
    }
  },
  {
    thai: "ลดความเร็ว",
    answers: ["decelerate"],
    details: {
      "decelerate": "(v.) ลดความเร็ว"
    }
  },
  {
    thai: "สมัคร ใช้",
    answers: ["apply"],
    details: {
      "apply": "(v.) สมัคร ใช้"
    }
  },
  {
    thai: "อนุญาต",
    answers: ["permit"],
    details: {
      "permit": "(v.) อนุญาต"
    }
  },
  {
    thai: "ห้าม",
    answers: ["prohibit", "forbid"],
    details: {
      "prohibit": "(v.) ห้าม",
      "forbid": "(v.) ห้าม"
    }
  },
  {
    thai: "ท่าให้มั่นใจ ท่าให้แน่ใจ",
    answers: ["assure"],
    details: {
      "assure": "(v.) ท่าให้มั่นใจ ท่าให้แน่ใจ"
    }
  },
  {
    thai: "อย่างแน่นอน",
    answers: ["absolutely", "certainly", "definitely"],
    details: {
      "absolutely": "(adv.) อย่างแน่นอน",
      "certainly": "(adv.) อย่างแน่นอน",
      "definitely": "(adv.) อย่างแน่นอน"
    }
  },
  {
    thai: "ที่เหนือกว่า",
    answers: ["superior"],
    details: {
      "superior": "(adj.) ที่เหนือกว่า"
    }
  },
  {
    thai: "ที่ต่ำกว่า",
    answers: ["inferior"],
    details: {
      "inferior": "(adj.) ที่ต่ำกว่า"
    }
  },
  {
    thai: "โชคดี",
    answers: ["fortunately"],
    details: {
      "fortunately": "(adv.) โชคดี"
    }
  },
  {
    thai: "แนะนํา",
    answers: ["recommend", "advise", "suggest"],
    details: {
      "recommend": "(v.) แนะนํา",
      "advise": "(v.) แนะนำ",
      "suggest": "(v.) แนะนำ"
    }
  },
  {
    thai: "อุทิศ ทุ่มเท",
    answers: ["dedicate", "devote"],
    details: {
      "dedicate": "(v.) อุทิศ",
      "devote": "(v.) ทุ่มเท"
    }
  },
  {
    thai: "ควบคุม กำหนด",
    answers: ["regulate"],
    details: {
      "regulate": "(v.) ควบคุม กำหนด"
    }
  },
  {
    thai: "นอกจากนี้ มากไปกว่านั้น",
    answers: ["furthermore", "moreover", "in addition"],
    details: {
      "furthermore": "(adv.) นอกจากนี้",
      "moreover": "(adv.) มากไปกว่านั้น",
      "in addition": "(phrase) นอกจากนี้"
    }
  },
  {
    thai: "สํารวจ",
    answers: ["survey"],
    details: {
      "survey": "(v.) สํารวจ"
    }
  },
  {
    thai: "ความพยายาม",
    answers: ["effort"],
    details: {
      "effort": "(n.) ความพยายาม"
    }
  },
  {
    thai: "จัดการ รับมือกับ",
    answers: ["manage", "handle"],
    details: {
      "manage": "(v.) จัดการ",
      "handle": "(v.) รับมือกับ"
    }
  },
  {
    thai: "เผชิญหน้า พบกัน เจอกัน",
    answers: ["encounter"],
    details: {
      "encounter": "(v.) เผชิญหน้า พบกัน เจอกัน"
    }
  },
  {
    thai: "การแจกจ่าย การกระจาย",
    answers: ["distribution"],
    details: {
      "distribution": "(n.) การแจกจ่าย การกระจาย"
    }
  },
  {
    thai: "แต่ละบุคคล",
    answers: ["individual"],
    details: {
      "individual": "(adj.) แต่ละบุคคล"
    }
  },
  {
    thai: "ก้าว เทศ",
    answers: ["pace"],
    details: {
      "pace": "(n.) ก้าว เทศ"
    }
  },
  {
    thai: "ศูนย์กลาง",
    answers: ["center"],
    details: {
      "center": "(n.) ศูนย์กลาง"
    }
  },
  {
    thai: "รอบนอก",
    answers: ["peripheral"],
    details: {
      "peripheral": "(adj.) รอบนอก"
    }
  },
  {
    thai: "ไม่เพียงแต่... แต่ยัง...",
    answers: ["not only... but also"],
    details: {
      "not only... but also": "(conj.) ไม่เพียงแต่... แต่ยัง..."
    }
  },
  {
    thai: "น่าหัวเราะ ไร้สาระ",
    answers: ["ridiculous", "absurd"],
    details: {
      "ridiculous": "(adj.) น่าหัวเราะ",
      "absurd": "(adj.) ไร้สาระ"
    }
  },

  // DAY 07
  {
    thai: "แก้ไข ปรับเปลี่ยน",
    answers: ["alter", "modify", "adjust", "amend"],
    details: {
      "alter": "(v.) เปลี่ยนแปลง",
      "modify": "(v.) ปรับเปลี่ยน",
      "adjust": "(v.) ปรับ",
      "amend": "(v.) แก้ไข"
    }
  },
  {
    thai: "ความเห็นอกเห็นใจ",
    answers: ["empathy", "sympathy", "compassion"],
    details: {
      "empathy": "(n.) ความเข้าใจความรู้สึก",
      "sympathy": "(n.) ความเห็นอกเห็นใจ",
      "compassion": "(n.) ความเมตตา"
    }
  },
  {
    thai: "ก่อน อันก่อน",
    answers: ["previous", "prior"],
    details: {
      "previous": "(adj.) ก่อน",
      "prior": "(adj.) อันก่อน"
    }
  },
  {
    thai: "รู้สึกขอบคุณ เห็นคุณค่า",
    answers: ["appreciate"],
    details: {
      "appreciate": "(v.) รู้สึกขอบคุณ เห็นคุณค่า"
    }
  },
  {
    thai: "ผลกระทบ แรงกระทบ",
    answers: ["impact"],
    details: {
      "impact": "(n.) ผลกระทบ แรงกระทบ"
    }
  },
  {
    thai: "ความขัดแย้ง",
    answers: ["conflict"],
    details: {
      "conflict": "(n.) ความขัดแย้ง"
    }
  },
  {
    thai: "การร้องเรียน การบ่น",
    answers: ["complaint"],
    details: {
      "complaint": "(n.) การร้องเรียน การบ่น"
    }
  },
  {
    thai: "ขึ้นอยู่กับ พึ่งพา",
    answers: ["depend on", "rely on"],
    details: {
      "depend on": "(phrasal v.) ขึ้นอยู่กับ",
      "rely on": "(phrasal v.) พึ่งพา"
    }
  },
  {
    thai: "ทั้งหมด",
    answers: ["entire"],
    details: {
      "entire": "(adj.) ทั้งหมด"
    }
  },
  {
    thai: "ประเด็น ปัญหา",
    answers: ["issue"],
    details: {
      "issue": "(n.) ประเด็น ปัญหา"
    }
  },
  {
    thai: "จําได้ รู้จัก ยอมรับ",
    answers: ["recognize"],
    details: {
      "recognize": "(v.) จําได้ รู้จัก ยอมรับ"
    }
  },
  {
    thai: "รับรู้ เข้าใจ",
    answers: ["perceive"],
    details: {
      "perceive": "(v.) รับรู้ เข้าใจ"
    }
  },
  {
    thai: "วิธีการ เข้าใกล้",
    answers: ["approach"],
    details: {
      "approach": "(n.) วิธีการ เข้าใกล้"
    }
  },
  {
    thai: "เรื่องสำคัญ สสาร",
    answers: ["matter"],
    details: {
      "matter": "(n.) เรื่องสำคัญ สสาร"
    }
  },
  {
    thai: "ต้องการ เรียกร้อง ร้องขอ",
    answers: ["demand", "request"],
    details: {
      "demand": "(v.) ต้องการ",
      "request": "(v.) ร้องขอ"
    }
  },
  {
    thai: "อัตราส่วน สัดส่วน",
    answers: ["ratio"],
    details: {
      "ratio": "(n.) อัตราส่วน สัดส่วน"
    }
  },
  {
    thai: "ที่เฉพาะเจาะจง โดยเฉพาะ",
    answers: ["particular", "specific"],
    details: {
      "particular": "(adj.) ที่เฉพาะเจาะจง",
      "specific": "(adj.) โดยเฉพาะ"
    }
  },
  {
    thai: "ความเร่งด่วน",
    answers: ["urgency"],
    details: {
      "urgency": "(n.) ความเร่งด่วน"
    }
  },
  {
    thai: "โดยตั้งใจ โดยเจตนา",
    answers: ["deliberately", "intentionally", "on purpose"],
    details: {
      "deliberately": "(adv.) โดยตั้งใจ",
      "intentionally": "(adv.) โดยเจตนา",
      "on purpose": "(phrase) โดยเจตนา"
    }
  },
  {
    thai: "โดยไม่ได้ตั้งใจ",
    answers: ["accidentally", "inadvertently"],
    details: {
      "accidentally": "(adv.) โดยไม่ได้ตั้งใจ",
      "inadvertently": "(adv.) โดยไม่ตั้งใจ"
    }
  },
  {
    thai: "จำนวนมาก",
    answers: ["numerous"],
    details: {
      "numerous": "(adj.) จำนวนมาก"
    }
  },
  {
    thai: "กลยุทธ์",
    answers: ["strategy"],
    details: {
      "strategy": "(n.) กลยุทธ์"
    }
  },
  {
    thai: "ประกอบไปด้วย",
    answers: ["consist", "comprise", "compose", "constitute"],
    details: {
      "consist": "(v.) ประกอบด้วย",
      "comprise": "(v.) ประกอบด้วย",
      "compose": "(v.) ประกอบด้วย",
      "constitute": "(v.) ประกอบเป็น"
    }
  },
  {
    thai: "ประมาณ",
    answers: ["approximate", "estimate"],
    details: {
      "approximate": "(v.) ประมาณ",
      "estimate": "(v.) ประมาณการ"
    }
  },
  {
    thai: "เกี่ยวข้อง เชื่อมโยง",
    answers: ["associate"],
    details: {
      "associate": "(v.) เกี่ยวข้อง เชื่อมโยง"
    }
  },
  {
    thai: "สามารถซื้อได้ สามารถจ่ายได้",
    answers: ["afford"],
    details: {
      "afford": "(v.) สามารถซื้อได้ สามารถจ่ายได้"
    }
  },
  {
    thai: "มุมมอง ทัศนคติ",
    answers: ["perspective", "outlook", "aspect"],
    details: {
      "perspective": "(n.) มุมมอง",
      "outlook": "(n.) ทัศนคติ",
      "aspect": "(n.) แง่มุม"
    }
  },
  {
    thai: "ความเศร้าโศก ความทุกข์",
    answers: ["grief", "sorrow", "anguish", "distress"],
    details: {
      "grief": "(n.) ความเศร้าโศก",
      "sorrow": "(n.) ความเศร้า",
      "anguish": "(n.) ความทุกข์ทรมาน",
      "distress": "(n.) ความทุกข์"
    }
  },
  {
    thai: "สงวน อนุรักษ์",
    answers: ["conserve"],
    details: {
      "conserve": "(v.) สงวน อนุรักษ์"
    }
  },
  {
    thai: "กําจัดออก",
    answers: ["get rid of", "dispose", "discard"],
    details: {
      "get rid of": "(phrasal v.) กําจัดออก",
      "dispose": "(v.) กำจัด",
      "discard": "(v.) ทิ้ง"
    }
  },

  // DAY 08
  {
    thai: "ทําให้สําเร็จ บรรลุผล",
    answers: ["achieve", "accomplish"],
    details: {
      "achieve": "(v.) บรรลุ",
      "accomplish": "(v.) ทําให้สําเร็จ"
    }
  },
  {
    thai: "วิพากษ์วิจารณ์",
    answers: ["criticize"],
    details: {
      "criticize": "(v.) วิพากษ์วิจารณ์"
    }
  },
  {
    thai: "สื่อความหมาย สื่อ",
    answers: ["convey"],
    details: {
      "convey": "(v.) สื่อความหมาย สื่อ"
    }
  },
  {
    thai: "ความพยายาม",
    answers: ["attempt"],
    details: {
      "attempt": "(n.) ความพยายาม"
    }
  },
  {
    thai: "ปกป้อง ป้องกัน",
    answers: ["defense"],
    details: {
      "defense": "(n.) การปกป้อง ป้องกัน"
    }
  },
  {
    thai: "มีนัยสําคัญ สําคัญ",
    answers: ["significant"],
    details: {
      "significant": "(adj.) มีนัยสําคัญ สําคัญ"
    }
  },
  {
    thai: "ศักยภาพ ที่อาจเกิดขึ้นได้",
    answers: ["potential"],
    details: {
      "potential": "(n.) ศักยภาพ"
    }
  },
  {
    thai: "ความมั่งคั่ง มีมาก",
    answers: ["wealth", "prosperity", "affluence"],
    details: {
      "wealth": "(n.) ความมั่งคั่ง",
      "prosperity": "(n.) ความเจริญรุ่งเรือง",
      "affluence": "(n.) ความร่ำรวย"
    }
  },
  {
    thai: "ความหายนะ",
    answers: ["disaster"],
    details: {
      "disaster": "(n.) ความหายนะ"
    }
  },
  {
    thai: "ดําเนินการ ปฏิบัติ ผ่าตัด",
    answers: ["operate"],
    details: {
      "operate": "(v.) ดําเนินการ ปฏิบัติ ผ่าตัด"
    }
  },
  {
    thai: "มีส่วนร่วม เกี่ยวข้องกับ หมั้น",
    answers: ["engage"],
    details: {
      "engage": "(v.) มีส่วนร่วม เกี่ยวข้องกับ หมั้น"
    }
  },
  {
    thai: "นายจ้าง เจ้าของ",
    answers: ["employer"],
    details: {
      "employer": "(n.) นายจ้าง เจ้าของ"
    }
  },
  {
    thai: "พนักงาน",
    answers: ["employee"],
    details: {
      "employee": "(n.) พนักงาน"
    }
  },
  {
    thai: "กระบวนการ ขั้นตอน",
    answers: ["process", "procedure"],
    details: {
      "process": "(n.) กระบวนการ",
      "procedure": "(n.) ขั้นตอน"
    }
  },
  {
    thai: "ผลประโยชน์ ข้อดี",
    answers: ["benefit"],
    details: {
      "benefit": "(n.) ผลประโยชน์ ข้อดี"
    }
  },
  {
    thai: "สิทธิพิเศษ",
    answers: ["privilege"],
    details: {
      "privilege": "(n.) สิทธิพิเศษ"
    }
  },
  {
    thai: "อธิบายให้เห็นภาพ",
    answers: ["illustrate"],
    details: {
      "illustrate": "(v.) อธิบายให้เห็นภาพ"
    }
  },
  {
    thai: "เพียงพอ",
    answers: ["adequate", "sufficient", "satisfactory", "enough"],
    details: {
      "adequate": "(adj.) เพียงพอ",
      "sufficient": "(adj.) เพียงพอ",
      "satisfactory": "(adj.) น่าพอใจ",
      "enough": "(adj.) เพียงพอ"
    }
  },
  {
    thai: "ไม่เพียงพอ ขาดแคลน",
    answers: ["inadequate", "insufficient", "deficient", "scarce", "lack of"],
    details: {
      "inadequate": "(adj.) ไม่เพียงพอ",
      "insufficient": "(adj.) ไม่เพียงพอ",
      "deficient": "(adj.) ขาดแคลน",
      "scarce": "(adj.) ขาดแคลน",
      "lack of": "(phrase) ขาด"
    }
  },
  {
    thai: "บริหาร จัดการ",
    answers: ["administer"],
    details: {
      "administer": "(v.) บริหาร จัดการ"
    }
  },
  {
    thai: "ยุค รุ่นอายุคน",
    answers: ["generation"],
    details: {
      "generation": "(n.) ยุค รุ่นอายุคน"
    }
  },
  {
    thai: "ในฐานะ ขณะที่",
    answers: ["as"],
    details: {
      "as": "(conj.) ในฐานะ ขณะที่"
    }
  },
  {
    thai: "จํากัด",
    answers: ["restrict"],
    details: {
      "restrict": "(v.) จํากัด"
    }
  },
  {
    thai: "เจรจาต่อรอง",
    answers: ["negotiate"],
    details: {
      "negotiate": "(v.) เจรจาต่อรอง"
    }
  },
  {
    thai: "ตัดสินใจแน่วแน่ กําหนด",
    answers: ["determine"],
    details: {
      "determine": "(v.) ตัดสินใจแน่วแน่ กําหนด"
    }
  },
  {
    thai: "ขัดแย้ง คัดค้าน",
    answers: ["contradict"],
    details: {
      "contradict": "(v.) ขัดแย้ง คัดค้าน"
    }
  },
  {
    thai: "ไม่สามารถเปลี่ยนกลับมาได้",
    answers: ["irreversible"],
    details: {
      "irreversible": "(adj.) ไม่สามารถเปลี่ยนกลับมาได้"
    }
  },
  {
    thai: "ผู้มีอํานาจ เจ้าหน้าที่",
    answers: ["authority", "official"],
    details: {
      "authority": "(n.) ผู้มีอํานาจ",
      "official": "(n.) เจ้าหน้าที่"
    }
  },
  {
    thai: "ยินยอม",
    answers: ["consent"],
    details: {
      "consent": "(v.) ยินยอม"
    }
  },
  {
    thai: "ความสนใจ ดอกเบี้ย ผลประโยชน์",
    answers: ["interest"],
    details: {
      "interest": "(n.) ความสนใจ ดอกเบี้ย ผลประโยชน์"
    }
  },

  // DAY 09
  {
    thai: "เลื่อนออกไป",
    answers: ["put off", "postpone", "delay"],
    details: {
      "put off": "(phrasal v.) เลื่อนออกไป",
      "postpone": "(v.) เลื่อนออกไป",
      "delay": "(v.) เลื่อนออกไป"
    }
  },
  {
    thai: "ตามทัน / อัพเดตชีวิต",
    answers: ["catch up"],
    details: {
      "catch up": "(phrasal v.) ตามทัน / อัพเดตชีวิต"
    }
  },
  {
    thai: "ความบังเอิญ",
    answers: ["coincidence"],
    details: {
      "coincidence": "(n.) ความบังเอิญ"
    }
  },
  {
    thai: "ข่มขู่ 威脅",
    answers: ["threaten"],
    details: {
      "threaten": "(v.) ข่มขู่ 威脅"
    }
  },
  {
    thai: "ปฏิเสธ",
    answers: ["decline", "refuse", "reject"],
    details: {
      "decline": "(v.) ปฏิเสธ",
      "refuse": "(v.) ปฏิเสธ",
      "reject": "(v.) ปฏิเสธ"
    }
  },
  {
    thai: "ที่ถึงแก่ชีวิต",
    answers: ["fatal"],
    details: {
      "fatal": "(adj.) ที่ถึงแก่ชีวิต"
    }
  },
  {
    thai: "ท้ายที่สุด ในที่สุด",
    answers: ["ultimately"],
    details: {
      "ultimately": "(adv.) ท้ายที่สุด ในที่สุด"
    }
  },
  {
    thai: "พิจารณา",
    answers: ["consider"],
    details: {
      "consider": "(v.) พิจารณา"
    }
  },
  {
    thai: "ใช้ได้จริง ทํางานได้",
    answers: ["functional"],
    details: {
      "functional": "(adj.) ใช้ได้จริง ทํางานได้"
    }
  },
  {
    thai: "สะสม เพิ่มพูน",
    answers: ["accumulate"],
    details: {
      "accumulate": "(v.) สะสม เพิ่มพูน"
    }
  },
  {
    thai: "คงอยู่บานส์ ยืนหยัด",
    answers: ["persistent"],
    details: {
      "persistent": "(adj.) คงอยู่บานส์ ยืนหยัด"
    }
  },
  {
    thai: "ที่มีกําไร",
    answers: ["lucrative", "profitable"],
    details: {
      "lucrative": "(adj.) ที่มีกําไร",
      "profitable": "(adj.) ที่มีกําไร"
    }
  },
  {
    thai: "เช่นเดียวกัน",
    answers: ["as well as"],
    details: {
      "as well as": "(conj.) เช่นเดียวกัน"
    }
  },
  {
    thai: "วิธี",
    answers: ["method"],
    details: {
      "method": "(n.) วิธี"
    }
  },
  {
    thai: "อุปสรรค สิ่งกีดขวาง",
    answers: ["obstacle"],
    details: {
      "obstacle": "(n.) อุปสรรค สิ่งกีดขวาง"
    }
  },
  {
    thai: "ได้รับความทุกข์",
    answers: ["suffer"],
    details: {
      "suffer": "(v.) ได้รับความทุกข์"
    }
  },
  {
    thai: "เห็นอกเห็นใจ คิดถึงแก่ผู้อื่น",
    answers: ["considerate", "thoughtful"],
    details: {
      "considerate": "(adj.) เห็นอกเห็นใจ",
      "thoughtful": "(adj.) คิดถึงแก่ผู้อื่น"
    }
  },
  {
    thai: "การทํางานร่วมกัน",
    answers: ["collaboration", "cooperation"],
    details: {
      "collaboration": "(n.) การทํางานร่วมกัน",
      "cooperation": "(n.) การร่วมมือ"
    }
  },
  {
    thai: "สัดส่วน อัตราส่วน",
    answers: ["proportion"],
    details: {
      "proportion": "(n.) สัดส่วน อัตราส่วน"
    }
  },
  {
    thai: "ที่เกี่ยวข้อง",
    answers: ["relevant"],
    details: {
      "relevant": "(adj.) ที่เกี่ยวข้อง"
    }
  },
  {
    thai: "สงสัย คาดว่า",
    answers: ["suspect"],
    details: {
      "suspect": "(v.) สงสัย คาดว่า"
    }
  },
  {
    thai: "งานที่ได้รับมอบหมาย",
    answers: ["assignment"],
    details: {
      "assignment": "(n.) งานที่ได้รับมอบหมาย"
    }
  },
  {
    thai: "มีความสอดคล้องกัน ติดต่อทางจดหมาย",
    answers: ["correspond"],
    details: {
      "correspond": "(v.) มีความสอดคล้องกัน ติดต่อทางจดหมาย"
    }
  },
  {
    thai: "รวบรวม รวมตัวกัน ประกอบ",
    answers: ["gather", "assemble", "collect"],
    details: {
      "gather": "(v.) รวบรวม",
      "assemble": "(v.) รวมตัวกัน",
      "collect": "(v.) เก็บรวบรวม"
    }
  },
  {
    thai: "อย่างมาก สุดขีด",
    answers: ["extreme", "drastic", "excessive", "intense", "utmost"],
    details: {
      "extreme": "(adj.) สุดขีด",
      "drastic": "(adj.) อย่างมาก",
      "excessive": "(adj.) มากเกินไป",
      "intense": "(adj.) รุนแรง",
      "utmost": "(adj.) สูงสุด"
    }
  },
  {
    thai: "ชั่วครู่",
    answers: ["brief", "momentary"],
    details: {
      "brief": "(adj.) สั้น",
      "momentary": "(adj.) ชั่วครู่"
    }
  },
  {
    thai: "การประชุม",
    answers: ["meeting", "conference", "convention"],
    details: {
      "meeting": "(n.) การประชุม",
      "conference": "(n.) การประชุม",
      "convention": "(n.) การประชุม"
    }
  },
  {
    thai: "มั่นใจ กล้าแสดงออก เด็ดขาด",
    answers: ["assertive"],
    details: {
      "assertive": "(adj.) มั่นใจ กล้าแสดงออก เด็ดขาด"
    }
  },
  {
    thai: "ซึ่งถูกกล่าวหา",
    answers: ["allege"],
    details: {
      "allege": "(v.) ซึ่งถูกกล่าวหา"
    }
  },
  {
    thai: "สื่อสาร",
    answers: ["communicate"],
    details: {
      "communicate": "(v.) สื่อสาร"
    }
  },

  // DAY 10
  {
    thai: "ยอมรับ รับทราบ รับ",
    answers: ["accept"],
    details: {
      "accept": "(v.) ยอมรับ รับทราบ รับ"
    }
  },
  {
    thai: "การเปรียบเทียบ",
    answers: ["comparison"],
    details: {
      "comparison": "(n.) การเปรียบเทียบ"
    }
  },
  {
    thai: "คล้ายกัน เหมือนกัน",
    answers: ["similar", "identical"],
    details: {
      "similar": "(adj.) คล้ายกัน",
      "identical": "(adj.) เหมือนกัน"
    }
  },
  {
    thai: "ดังนั้น เพราะฉะนั้น",
    answers: ["thus", "therefore", "hence"],
    details: {
      "thus": "(adv.) ดังนั้น",
      "therefore": "(adv.) ดังนั้น",
      "hence": "(adv.) เพราะฉะนั้น"
    }
  },
  {
    thai: "อย่างสมบูรณ์ อย่างครบถ้วน",
    answers: ["completely"],
    details: {
      "completely": "(adv.) อย่างสมบูรณ์ อย่างครบถ้วน"
    }
  },
  {
    thai: "แน่นอน ชัดเจน",
    answers: ["definite", "certain"],
    details: {
      "definite": "(adj.) แน่นอน",
      "certain": "(adj.) แน่นอน"
    }
  },
  {
    thai: "ทําให้เป็นอันตราย",
    answers: ["endanger"],
    details: {
      "endanger": "(v.) ทําให้เป็นอันตราย"
    }
  },
  {
    thai: "ไกล ห่างไกล",
    answers: ["distant", "remote"],
    details: {
      "distant": "(adj.) ไกล",
      "remote": "(adj.) ห่างไกล"
    }
  },
  {
    thai: "มีสติ ตระหนักรู้",
    answers: ["conscious"],
    details: {
      "conscious": "(adj.) มีสติ ตระหนักรู้"
    }
  },
  {
    thai: "กําจัด",
    answers: ["eliminate", "eradicate", "abolish", "dispose of", "get rid of", "exterminate"],
    details: {
      "eliminate": "(v.) กําจัด",
      "eradicate": "(v.) ขจัด",
      "abolish": "(v.) เลิก",
      "dispose of": "(phrasal v.) กำจัด",
      "get rid of": "(phrasal v.) กำจัด",
      "exterminate": "(v.) กำจัด"
    }
  },
  {
    thai: "ประชากร",
    answers: ["population"],
    details: {
      "population": "(n.) ประชากร"
    }
  },
  {
    thai: "ทําให้เสียสมาธิ ทําให้ไขว้เขว",
    answers: ["distract"],
    details: {
      "distract": "(v.) ทําให้เสียสมาธิ ทําให้ไขว้เขว"
    }
  },
  {
    thai: "วัฒนธรรม",
    answers: ["culture"],
    details: {
      "culture": "(n.) วัฒนธรรม"
    }
  },
  {
    thai: "อย่างไรก็ตาม",
    answers: ["however", "yet", "nevertheless", "nonetheless"],
    details: {
      "however": "(adv.) อย่างไรก็ตาม",
      "yet": "(adv.) อย่างไรก็ตาม",
      "nevertheless": "(adv.) อย่างไรก็ตาม",
      "nonetheless": "(adv.) อย่างไรก็ตาม"
    }
  },
  {
    thai: "ดังนั้น ผลที่ตามมา",
    answers: ["consequently", "as a result", "therefore"],
    details: {
      "consequently": "(adv.) ดังนั้น",
      "as a result": "(phrase) ผลที่ตามมา",
      "therefore": "(adv.) ดังนั้น"
    }
  },
  {
    thai: "เข้าแทนที่",
    answers: ["substitute"],
    details: {
      "substitute": "(v.) เข้าแทนที่"
    }
  },
  {
    thai: "ทันทีทันใด",
    answers: ["suddenly", "immediately", "instantly", "abruptly", "promptly"],
    details: {
      "suddenly": "(adv.) ทันทีทันใด",
      "immediately": "(adv.) ทันที",
      "instantly": "(adv.) ทันที",
      "abruptly": "(adv.) อย่างกะทันหัน",
      "promptly": "(adv.) อย่างรวดเร็ว"
    }
  },
  {
    thai: "การข่มขู่ การคุกคาม",
    answers: ["threat"],
    details: {
      "threat": "(n.) การข่มขู่ การคุกคาม"
    }
  },
  {
    thai: "ผลที่ตามมา",
    answers: ["consequence"],
    details: {
      "consequence": "(n.) ผลที่ตามมา"
    }
  },
  {
    thai: "เนื้อหาสาระ ความพึงพอใจ",
    answers: ["content"],
    details: {
      "content": "(n.) เนื้อหาสาระ ความพึงพอใจ"
    }
  },
  {
    thai: "จัดการกับ รับมือกับ",
    answers: ["cope with", "deal with", "handle"],
    details: {
      "cope with": "(phrasal v.) รับมือกับ",
      "deal with": "(phrasal v.) จัดการกับ",
      "handle": "(v.) รับมือกับ"
    }
  },
  {
    thai: "ประนีประนอม",
    answers: ["compromise"],
    details: {
      "compromise": "(v.) ประนีประนอม"
    }
  },
  {
    thai: "ผู้เชี่ยวชาญ",
    answers: ["expert", "specialist", "professional"],
    details: {
      "expert": "(n.) ผู้เชี่ยวชาญ",
      "specialist": "(n.) ผู้เชี่ยวชาญ",
      "professional": "(n.) ผู้เชี่ยวชาญ"
    }
  },
  {
    thai: "สืบสวน สอบสวน",
    answers: ["investigate"],
    details: {
      "investigate": "(v.) สืบสวน สอบสวน"
    }
  },
  {
    thai: "พึงพอใจ",
    answers: ["satisfied", "pleased", "content"],
    details: {
      "satisfied": "(adj.) พึงพอใจ",
      "pleased": "(adj.) พอใจ",
      "content": "(adj.) พึงพอใจ"
    }
  },
  {
    thai: "ไม่คุ้นเคย ไม่สนิทสนม",
    answers: ["unfamiliar"],
    details: {
      "unfamiliar": "(adj.) ไม่คุ้นเคย ไม่สนิทสนม"
    }
  },
  {
    thai: "หนึ่งในสี่",
    answers: ["quarter"],
    details: {
      "quarter": "(n.) หนึ่งในสี่"
    }
  },
  {
    thai: "รักษาไว้ คงไว้",
    answers: ["retain"],
    details: {
      "retain": "(v.) รักษาไว้ คงไว้"
    }
  },
  {
    thai: "ผู้ก่อตั้ง",
    answers: ["founder"],
    details: {
      "founder": "(n.) ผู้ก่อตั้ง"
    }
  },
  {
    thai: "ทําให้อ่อนแอ",
    answers: ["weaken"],
    details: {
      "weaken": "(v.) ทําให้อ่อนแอ"
    }
  },

  // DAY 11
  {
    thai: "เปิดเผยออกมา",
    answers: ["expose"],
    details: {
      "expose": "(v.) เปิดเผยออกมา"
    }
  },
  {
    thai: "ยั่งยืน",
    answers: ["sustainable"],
    details: {
      "sustainable": "(adj.) ยั่งยืน"
    }
  },
  {
    thai: "ในทางกลับกัน",
    answers: ["on the other hand", "on the contrary", "in contrast"],
    details: {
      "on the other hand": "(phrase) ในทางกลับกัน",
      "on the contrary": "(phrase) ในทางตรงกันข้าม",
      "in contrast": "(phrase) ในทางตรงกันข้าม"
    }
  },
  {
    thai: "โกรธ",
    answers: ["angry", "furious", "enraged", "infuriated"],
    details: {
      "angry": "(adj.) โกรธ",
      "furious": "(adj.) โกรธจัด",
      "enraged": "(adj.) โกรธมาก",
      "infuriated": "(adj.) โกรธมาก"
    }
  },
  {
    thai: "ต่อมา หลังจากนั้น",
    answers: ["subsequently"],
    details: {
      "subsequently": "(adv.) ต่อมา หลังจากนั้น"
    }
  },
  {
    thai: "ความรุนแรง",
    answers: ["violence"],
    details: {
      "violence": "(n.) ความรุนแรง"
    }
  },
  {
    thai: "หลากหลาย",
    answers: ["various", "diverse", "assorted"],
    details: {
      "various": "(adj.) หลากหลาย",
      "diverse": "(adj.) หลากหลาย",
      "assorted": "(adj.) หลากหลาย"
    }
  },
  {
    thai: "แสดงออก เร่งด่วน",
    answers: ["express"],
    details: {
      "express": "(v.) แสดงออก"
    }
  },
  {
    thai: "เพิ่มเติม เสริม",
    answers: ["additional"],
    details: {
      "additional": "(adj.) เพิ่มเติม เสริม"
    }
  },
  {
    thai: "ความแตกต่าง ตรงกันข้าม",
    answers: ["contrast"],
    details: {
      "contrast": "(n.) ความแตกต่าง ตรงกันข้าม"
    }
  },
  {
    thai: "ทบทวน แก้ไข",
    answers: ["revise"],
    details: {
      "revise": "(v.) ทบทวน แก้ไข"
    }
  },
  {
    thai: "เปิดเผย",
    answers: ["reveal"],
    details: {
      "reveal": "(v.) เปิดเผย"
    }
  },
  {
    thai: "ใช้ประโยชน์ เอาเปรียบ",
    answers: ["exploit"],
    details: {
      "exploit": "(v.) ใช้ประโยชน์ เอาเปรียบ"
    }
  },
  {
    thai: "ตีความ",
    answers: ["interpret"],
    details: {
      "interpret": "(v.) ตีความ"
    }
  },
  {
    thai: "อดทน ทนทาน",
    answers: ["endure"],
    details: {
      "endure": "(v.) อดทน ทนทาน"
    }
  },
  {
    thai: "การรวมกัน การผสมกัน",
    answers: ["combination"],
    details: {
      "combination": "(n.) การรวมกัน การผสมกัน"
    }
  },
  {
    thai: "เสียดสี ประชดประชัน",
    answers: ["sarcastic"],
    details: {
      "sarcastic": "(adj.) เสียดสี ประชดประชัน"
    }
  },
  {
    thai: "ขัดขวาง ระงับ ยับยั้ง",
    answers: ["deter", "suspend"],
    details: {
      "deter": "(v.) ขัดขวาง",
      "suspend": "(v.) ระงับ"
    }
  },
  {
    thai: "ทําให้สิ้นสุด",
    answers: ["put an end"],
    details: {
      "put an end": "(phrase) ทําให้สิ้นสุด"
    }
  },
  {
    thai: "ลําดับความสําคัญ สิทธิพิเศษ",
    answers: ["priority"],
    details: {
      "priority": "(n.) ลําดับความสําคัญ สิทธิพิเศษ"
    }
  },
  {
    thai: "ระมัดระวัง รอบคอบ",
    answers: ["cautious"],
    details: {
      "cautious": "(adj.) ระมัดระวัง รอบคอบ"
    }
  },
  {
    thai: "บริษัท",
    answers: ["company", "corporation", "firm"],
    details: {
      "company": "(n.) บริษัท",
      "corporation": "(n.) บริษัท",
      "firm": "(n.) บริษัท"
    }
  },
  {
    thai: "ซึ่งหลีกเลี่ยงไปไม่ได้",
    answers: ["inevitable"],
    details: {
      "inevitable": "(adj.) ซึ่งหลีกเลี่ยงไปไม่ได้"
    }
  },
  {
    thai: "ทําให้สับสน งงงวย",
    answers: ["confuse", "perplex", "puzzle", "bewilder", "baffle"],
    details: {
      "confuse": "(v.) ทําให้สับสน",
      "perplex": "(v.) ทําให้งง",
      "puzzle": "(v.) ทําให้งง",
      "bewilder": "(v.) ทําให้งงงวย",
      "baffle": "(v.) ทําให้งง"
    }
  },
  {
    thai: "คุณสมบัติ",
    answers: ["qualification"],
    details: {
      "qualification": "(n.) คุณสมบัติ"
    }
  },
  {
    thai: "ทําต่อไป",
    answers: ["carry on"],
    details: {
      "carry on": "(phrasal v.) ทําต่อไป"
    }
  },
  {
    thai: "นอกจากนี้",
    answers: ["beside", "apart from", "aside from"],
    details: {
      "beside": "(prep.) นอกจากนี้",
      "apart from": "(phrase) นอกจากนี้",
      "aside from": "(phrase) นอกจากนี้"
    }
  },
  {
    thai: "อดทน",
    answers: ["tolerate"],
    details: {
      "tolerate": "(v.) อดทน"
    }
  },
  {
    thai: "อาศัยอยู่ใน ยึดครอง",
    answers: ["occupy"],
    details: {
      "occupy": "(v.) อาศัยอยู่ใน ยึดครอง"
    }
  },
  {
    thai: "เลี้ยงดู สนับสนุน",
    answers: ["foster"],
    details: {
      "foster": "(v.) เลี้ยงดู สนับสนุน"
    }
  },

  // DAY 12
  {
    thai: "การลงทุน",
    answers: ["investment"],
    details: {
      "investment": "(n.) การลงทุน"
    }
  },
  {
    thai: "ข้อมูล",
    answers: ["data", "information"],
    details: {
      "data": "(n.) ข้อมูล",
      "information": "(n.) ข้อมูล"
    }
  },
  {
    thai: "ให้ข้อมูล แจ้งให้ทราบ",
    answers: ["inform"],
    details: {
      "inform": "(v.) ให้ข้อมูล แจ้งให้ทราบ"
    }
  },
  {
    thai: "ซับซ้อน",
    answers: ["complicated", "complex", "intricate"],
    details: {
      "complicated": "(adj.) ซับซ้อน",
      "complex": "(adj.) ซับซ้อน",
      "intricate": "(adj.) ซับซ้อน"
    }
  },
  {
    thai: "ที่ไม่ได้คาดไว้",
    answers: ["unexpected"],
    details: {
      "unexpected": "(adj.) ที่ไม่ได้คาดไว้"
    }
  },
  {
    thai: "ทําให้ไม่ได้รับ ทําให้สูญเสีย",
    answers: ["deprive"],
    details: {
      "deprive": "(v.) ทําให้ไม่ได้รับ ทําให้สูญเสีย"
    }
  },
  {
    thai: "ชานเมือง",
    answers: ["suburb"],
    details: {
      "suburb": "(n.) ชานเมือง"
    }
  },
  {
    thai: "ในเมือง เกี่ยวกับเมือง",
    answers: ["urban"],
    details: {
      "urban": "(adj.) ในเมือง เกี่ยวกับเมือง"
    }
  },
  {
    thai: "ปกติ เป็นประจำ",
    answers: ["regular"],
    details: {
      "regular": "(adj.) ปกติ เป็นประจำ"
    }
  },
  {
    thai: "ทําให้ก้าวหน้า",
    answers: ["advance"],
    details: {
      "advance": "(v.) ทําให้ก้าวหน้า"
    }
  },
  {
    thai: "ทฤษฎี",
    answers: ["theory"],
    details: {
      "theory": "(n.) ทฤษฎี"
    }
  },
  {
    thai: "เจริญรุ่งเรือง",
    answers: ["thrive", "flourish", "prosper"],
    details: {
      "thrive": "(v.) เจริญรุ่งเรือง",
      "flourish": "(v.) เจริญรุ่งเรือง",
      "prosper": "(v.) เจริญรุ่งเรือง"
    }
  },
  {
    thai: "นํามาใช้ รับเลี้ยงบุตรบุญธรรม",
    answers: ["adopt"],
    details: {
      "adopt": "(v.) นํามาใช้ รับเลี้ยงบุตรบุญธรรม"
    }
  },
  {
    thai: "จริงๆแล้ว อย่างแท้จริง",
    answers: ["literally"],
    details: {
      "literally": "(adv.) จริงๆแล้ว อย่างแท้จริง"
    }
  },
  {
    thai: "แยกแยะความแตกต่าง",
    answers: ["differentiate", "distinguish"],
    details: {
      "differentiate": "(v.) แยกแยะความแตกต่าง",
      "distinguish": "(v.) แยกแยะความแตกต่าง"
    }
  },
  {
    thai: "ใหญ่มาก มากมาย",
    answers: ["massive", "enormous", "gigantic", "immense", "colossal", "tremendous"],
    details: {
      "massive": "(adj.) ใหญ่มาก",
      "enormous": "(adj.) ใหญ่มาก",
      "gigantic": "(adj.) ใหญ่มาก",
      "immense": "(adj.) ใหญ่มาก",
      "colossal": "(adj.) ใหญ่มาก",
      "tremendous": "(adj.) ใหญ่มาก"
    }
  },
  {
    thai: "กว้างขวาง",
    answers: ["extensive"],
    details: {
      "extensive": "(adj.) กว้างขวาง"
    }
  },
  {
    thai: "ความหวาดกลัว",
    answers: ["horror", "terror", "fright"],
    details: {
      "horror": "(n.) ความหวาดกลัว",
      "terror": "(n.) ความหวาดกลัว",
      "fright": "(n.) ความกลัว"
    }
  },
  {
    thai: "ผู้อพยพ",
    answers: ["immigrant", "migrant"],
    details: {
      "immigrant": "(n.) ผู้อพยพ",
      "migrant": "(n.) ผู้อพยพ"
    }
  },
  {
    thai: "น่ากลัว",
    answers: ["frightening", "terrifying"],
    details: {
      "frightening": "(adj.) น่ากลัว",
      "terrifying": "(adj.) น่ากลัว"
    }
  },
  {
    thai: "มีแนวโน้มที่จะ",
    answers: ["incline to", "towards sth"],
    details: {
      "incline to": "(v.) มีแนวโน้มที่จะ",
      "towards sth": "(prep.) มีแนวโน้มที่จะ"
    }
  },
  {
    thai: "มีแนวโน้มต่อ... อ่อนไหวต่อการเกิด...",
    answers: ["prone to", "susceptible to"],
    details: {
      "prone to": "(adj.) มีแนวโน้มต่อ...",
      "susceptible to": "(adj.) อ่อนไหวต่อการเกิด..."
    }
  },
  {
    thai: "มีปัญญา",
    answers: ["intelligent"],
    details: {
      "intelligent": "(adj.) มีปัญญา"
    }
  },
  {
    thai: "ต่อต้าน สกัดกั้น",
    answers: ["against"],
    details: {
      "against": "(prep.) ต่อต้าน สกัดกั้น"
    }
  },
  {
    thai: "ยกตัวอย่างเช่น",
    answers: ["for instance", "for example"],
    details: {
      "for instance": "(phrase) ยกตัวอย่างเช่น",
      "for example": "(phrase) ยกตัวอย่างเช่น"
    }
  },
  {
    thai: "แก้แค้น",
    answers: ["revenge"],
    details: {
      "revenge": "(n.) แก้แค้น"
    }
  },
  {
    thai: "ธรรมดา น่าเบื่อ",
    answers: ["mundane"],
    details: {
      "mundane": "(adj.) ธรรมดา น่าเบื่อ"
    }
  },
  {
    thai: "สิ่งดึงดูด ความน่าหลงไหล",
    answers: ["attraction"],
    details: {
      "attraction": "(n.) สิ่งดึงดูด ความน่าหลงไหล"
    }
  },
  {
    thai: "ความเท่าเทียม",
    answers: ["equality"],
    details: {
      "equality": "(n.) ความเท่าเทียม"
    }
  },
  {
    thai: "น่าขัน ตลก",
    answers: ["humorous", "hilarious"],
    details: {
      "humorous": "(adj.) น่าขัน",
      "hilarious": "(adj.) ตลก"
    }
  },

  // DAY 13
  {
    thai: "การวิเคราะห์",
    answers: ["analysis"],
    details: {
      "analysis": "(n.) การวิเคราะห์"
    }
  },
  {
    thai: "มีชื่อเสียง เด่นดัง",
    answers: ["famous", "well known", "celebrated", "renowned", "distinguished"],
    details: {
      "famous": "(adj.) มีชื่อเสียง",
      "well known": "(adj.) เด่นดัง",
      "celebrated": "(adj.) มีชื่อเสียง",
      "renowned": "(adj.) มีชื่อเสียง",
      "distinguished": "(adj.) เด่น"
    }
  },
  {
    thai: "มีชื่อเสียงในทางไม่ดี อื้อฉาว",
    answers: ["notorious", "infamous", "scandalous"],
    details: {
      "notorious": "(adj.) มีชื่อเสียงในทางไม่ดี",
      "infamous": "(adj.) อื้อฉาว",
      "scandalous": "(adj.) อื้อฉาว"
    }
  },
  {
    thai: "ระเบียบข้อบังคับ",
    answers: ["regulation"],
    details: {
      "regulation": "(n.) ระเบียบข้อบังคับ"
    }
  },
  {
    thai: "การรับรู้ มุมมอง",
    answers: ["perception"],
    details: {
      "perception": "(n.) การรับรู้ มุมมอง"
    }
  },
  {
    thai: "พื้นที่ ขอบเขต อาณาจักร",
    answers: ["region", "realm"],
    details: {
      "region": "(n.) พื้นที่",
      "realm": "(n.) อาณาจักร"
    }
  },
  {
    thai: "การเปลี่ยนผ่าน",
    answers: ["transition"],
    details: {
      "transition": "(n.) การเปลี่ยนผ่าน"
    }
  },
  {
    thai: "ส่งผ่าน ถ่ายทอด",
    answers: ["transmit"],
    details: {
      "transmit": "(v.) ส่งผ่าน ถ่ายทอด"
    }
  },
  {
    thai: "แบ่งแยก เลือกปฏิบัติ",
    answers: ["discriminate"],
    details: {
      "discriminate": "(v.) แบ่งแยก เลือกปฏิบัติ"
    }
  },
  {
    thai: "ความมุ่งมั่น",
    answers: ["commitment"],
    details: {
      "commitment": "(n.) ความมุ่งมั่น"
    }
  },
  {
    thai: "ทําให้อับอาย",
    answers: ["humiliate"],
    details: {
      "humiliate": "(v.) ทําให้อับอาย"
    }
  },
  {
    thai: "รุกราน",
    answers: ["invade"],
    details: {
      "invade": "(v.) รุกราน"
    }
  },
  {
    thai: "ตรวจจับ",
    answers: ["detect"],
    details: {
      "detect": "(v.) ตรวจจับ"
    }
  },
  {
    thai: "ใช้ บริโภค",
    answers: ["consume"],
    details: {
      "consume": "(v.) ใช้ บริโภค"
    }
  },
  {
    thai: "ตีพิมพ์",
    answers: ["publish"],
    details: {
      "publish": "(v.) ตีพิมพ์"
    }
  },
  {
    thai: "ความรําคาญ สิ่งรบกวน",
    answers: ["annoyance"],
    details: {
      "annoyance": "(n.) ความรําคาญ สิ่งรบกวน"
    }
  },
  {
    thai: "แยกออกกัน ทําให้โดดเดี่ยว",
    answers: ["isolate"],
    details: {
      "isolate": "(v.) แยกออกกัน ทําให้โดดเดี่ยว"
    }
  },
  {
    thai: "ขยายออก แผ่ออก ยืดออก",
    answers: ["expand", "extend"],
    details: {
      "expand": "(v.) ขยายออก",
      "extend": "(v.) แผ่ออก ยืดออก"
    }
  },
  {
    thai: "ชดเชย ทดแทน",
    answers: ["compensate"],
    details: {
      "compensate": "(v.) ชดเชย ทดแทน"
    }
  },
  {
    thai: "ทางเลือก",
    answers: ["alternative"],
    details: {
      "alternative": "(n.) ทางเลือก"
    }
  },
  {
    thai: "สอบถาม",
    answers: ["inquire"],
    details: {
      "inquire": "(v.) สอบถาม"
    }
  },
  {
    thai: "ปกครอง ครอบงํา",
    answers: ["dominate"],
    details: {
      "dominate": "(v.) ปกครอง ครอบงํา"
    }
  },
  {
    thai: "รวมเป็นหนึ่ง",
    answers: ["unite", "unify"],
    details: {
      "unite": "(v.) รวมเป็นหนึ่ง",
      "unify": "(v.) รวมเป็นหนึ่ง"
    }
  },
  {
    thai: "น่าไว้วางใจ น่าเชื่อถือ",
    answers: ["trustworthy"],
    details: {
      "trustworthy": "(adj.) น่าไว้วางใจ น่าเชื่อถือ"
    }
  },
  {
    thai: "มากเกินไป",
    answers: ["excessive"],
    details: {
      "excessive": "(adj.) มากเกินไป"
    }
  },
  {
    thai: "ได้รับ",
    answers: ["gain"],
    details: {
      "gain": "(v.) ได้รับ"
    }
  },
  {
    thai: "ตั้งถิ่นฐาน",
    answers: ["settle"],
    details: {
      "settle": "(v.) ตั้งถิ่นฐาน"
    }
  },
  {
    thai: "คล้ายคลึง",
    answers: ["resemble"],
    details: {
      "resemble": "(v.) คล้ายคลึง"
    }
  },
  {
    thai: "เป็นผู้ใหญ่",
    answers: ["mature"],
    details: {
      "mature": "(adj.) เป็นผู้ใหญ่"
    }
  },
  {
    thai: "เสมือนจริง",
    answers: ["virtual"],
    details: {
      "virtual": "(adj.) เสมือนจริง"
    }
  },

  // DAY 14
  {
    thai: "เมื่อ ครั้งหนึ่ง",
    answers: ["once"],
    details: {
      "once": "(adv.) เมื่อ ครั้งหนึ่ง"
    }
  },
  {
    thai: "ไม่สนใจ เฉยเมย",
    answers: ["indifferent"],
    details: {
      "indifferent": "(adj.) ไม่สนใจ เฉยเมย"
    }
  },
  {
    thai: "อยากรู้อยากเห็น",
    answers: ["curious"],
    details: {
      "curious": "(adj.) อยากรู้อยากเห็น"
    }
  },
  {
    thai: "การเพิกเฉย",
    answers: ["ignorance"],
    details: {
      "ignorance": "(n.) การเพิกเฉย"
    }
  },
  {
    thai: "ตัวแทน ผู้แทน",
    answers: ["representative", "proxy", "delegate"],
    details: {
      "representative": "(n.) ตัวแทน",
      "proxy": "(n.) ผู้แทน",
      "delegate": "(n.) ผู้แทน"
    }
  },
  {
    thai: "รากฐาน พื้นฐาน",
    answers: ["basis", "foundation"],
    details: {
      "basis": "(n.) รากฐาน",
      "foundation": "(n.) พื้นฐาน"
    }
  },
  {
    thai: "ที่พึ่งตัวเองได้ เป็นอิสระ",
    answers: ["independent"],
    details: {
      "independent": "(adj.) ที่พึ่งตัวเองได้ เป็นอิสระ"
    }
  },
  {
    thai: "ไม่แน่นอน/ไม่แน่ใจ",
    answers: ["uncertain"],
    details: {
      "uncertain": "(adj.) ไม่แน่นอน/ไม่แน่ใจ"
    }
  },
  {
    thai: "เชี่ยวชาญ",
    answers: ["proficient"],
    details: {
      "proficient": "(adj.) เชี่ยวชาญ"
    }
  },
  {
    thai: "มีความสุข ปิติยินดี",
    answers: ["ecstatic", "exhilarated", "elated"],
    details: {
      "ecstatic": "(adj.) มีความสุข",
      "exhilarated": "(adj.) ปิติยินดี",
      "elated": "(adj.) ดีใจมาก"
    }
  },
  {
    thai: "ยืนยัน",
    answers: ["insist"],
    details: {
      "insist": "(v.) ยืนยัน"
    }
  },
  {
    thai: "มีส่วนร่วมใน",
    answers: ["take part in"],
    details: {
      "take part in": "(phrase) มีส่วนร่วมใน"
    }
  },
  {
    thai: "รวมเข้ามา",
    answers: ["include", "incorporate"],
    details: {
      "include": "(v.) รวมเข้ามา",
      "incorporate": "(v.) รวมเข้ามา"
    }
  },
  {
    thai: "ไม่รวม ยกเว้น",
    answers: ["exclude", "omit", "leave out"],
    details: {
      "exclude": "(v.) ไม่รวม",
      "omit": "(v.) ยกเว้น",
      "leave out": "(phrasal v.) ไม่รวม"
    }
  },
  {
    thai: "ปรารถนา อยากได้มาก",
    answers: ["crave", "yearn for", "long for"],
    details: {
      "crave": "(v.) ปรารถนา",
      "yearn for": "(phrasal v.) อยากได้มาก",
      "long for": "(phrasal v.) อยากได้มาก"
    }
  },
  {
    thai: "หน้าที่ ความรับผิดชอบ",
    answers: ["duty", "responsibility"],
    details: {
      "duty": "(n.) หน้าที่",
      "responsibility": "(n.) ความรับผิดชอบ"
    }
  },
  {
    thai: "ทําตกลง จัดการ",
    answers: ["deal"],
    details: {
      "deal": "(v.) ทําตกลง จัดการ"
    }
  },
  {
    thai: "เส้นทาง",
    answers: ["route"],
    details: {
      "route": "(n.) เส้นทาง"
    }
  },
  {
    thai: "การบาดเจ็บ",
    answers: ["injury"],
    details: {
      "injury": "(n.) การบาดเจ็บ"
    }
  },
  {
    thai: "ดิ้นรน",
    answers: ["struggle"],
    details: {
      "struggle": "(v.) ดิ้นรน"
    }
  },
  {
    thai: "ใช้ประโยชน์ ทําให้เกิดประโยชน์",
    answers: ["utilize"],
    details: {
      "utilize": "(v.) ใช้ประโยชน์ ทําให้เกิดประโยชน์"
    }
  },
  {
    thai: "ระดับกลาง",
    answers: ["intermediate"],
    details: {
      "intermediate": "(adj.) ระดับกลาง"
    }
  },
  {
    thai: "อารมณ์",
    answers: ["temper", "temperament"],
    details: {
      "temper": "(n.) อารมณ์",
      "temperament": "(n.) อารมณ์"
    }
  },
  {
    thai: "ซึ่งไม่เชี่ยวชาญ",
    answers: ["unskilled"],
    details: {
      "unskilled": "(adj.) ซึ่งไม่เชี่ยวชาญ"
    }
  },
  {
    thai: "ลึกซึ้ง",
    answers: ["profound"],
    details: {
      "profound": "(adj.) ลึกซึ้ง"
    }
  },
  {
    thai: "ปิดล้อม ล้อมรอบ",
    answers: ["enclose"],
    details: {
      "enclose": "(v.) ปิดล้อม ล้อมรอบ"
    }
  },
  {
    thai: "มีจริยธรรม มีคุณธรรม",
    answers: ["ethical", "moral", "virtuous"],
    details: {
      "ethical": "(adj.) มีจริยธรรม",
      "moral": "(adj.) มีคุณธรรม",
      "virtuous": "(adj.) มีคุณธรรม"
    }
  },
  {
    thai: "เปิดเผย(ข้อมูล)",
    answers: ["disclose"],
    details: {
      "disclose": "(v.) เปิดเผย(ข้อมูล)"
    }
  },
  {
    thai: "ชื่นชม",
    answers: ["admire"],
    details: {
      "admire": "(v.) ชื่นชม"
    }
  },
  {
    thai: "การปฏิวัติ",
    answers: ["revolution"],
    details: {
      "revolution": "(n.) การปฏิวัติ"
    }
  },

  // DAY 15
  {
    thai: "ทําให้โกรธ",
    answers: ["offend"],
    details: {
      "offend": "(v.) ทําให้โกรธ"
    }
  },
  {
    thai: "พิเศษ ไม่ธรรมดา",
    answers: ["extraordinary", "exceptional", "remarkable", "unique"],
    details: {
      "extraordinary": "(adj.) พิเศษ",
      "exceptional": "(adj.) ไม่ธรรมดา",
      "remarkable": "(adj.) น่าทึ่ง",
      "unique": "(adj.) ไม่เหมือนใคร"
    }
  },
  {
    thai: "แผนการ แผนการ",
    answers: ["scheme"],
    details: {
      "scheme": "(n.) แผนการ"
    }
  },
  {
    thai: "คู่ต่อสู้ คู่แข่ง",
    answers: ["opponent"],
    details: {
      "opponent": "(n.) คู่ต่อสู้ คู่แข่ง"
    }
  },
  {
    thai: "เพิกเฉย ไม่ใส่ใจ",
    answers: ["neglect"],
    details: {
      "neglect": "(v.) เพิกเฉย ไม่ใส่ใจ"
    }
  },
  {
    thai: "เกี่ยวกับการเมือง",
    answers: ["political"],
    details: {
      "political": "(adj.) เกี่ยวกับการเมือง"
    }
  },
  {
    thai: "ปฏิเสธ ไม่ยอมรับ",
    answers: ["deny"],
    details: {
      "deny": "(v.) ปฏิเสธ ไม่ยอมรับ"
    }
  },
  {
    thai: "แหล่งที่มา แหล่งข้อมูล",
    answers: ["source"],
    details: {
      "source": "(n.) แหล่งที่มา แหล่งข้อมูล"
    }
  },
  {
    thai: "สารภาพ",
    answers: ["confess"],
    details: {
      "confess": "(v.) สารภาพ"
    }
  },
  {
    thai: "เลื่อนเวลาออกไป",
    answers: ["postpone"],
    details: {
      "postpone": "(v.) เลื่อนเวลาออกไป"
    }
  },
  {
    thai: "นวัตกรรม",
    answers: ["innovation"],
    details: {
      "innovation": "(n.) นวัตกรรม"
    }
  },
  {
    thai: "จัดเตรียม เตรียมการ",
    answers: ["arrange"],
    details: {
      "arrange": "(v.) จัดเตรียม เตรียมการ"
    }
  },
  {
    thai: "ดําเนินการต่อไป",
    answers: ["proceed"],
    details: {
      "proceed": "(v.) ดําเนินการต่อไป"
    }
  },
  {
    thai: "ทําให้รําคาญ รบกวน",
    answers: ["bother"],
    details: {
      "bother": "(v.) ทําให้รําคาญ รบกวน"
    }
  },
  {
    thai: "ไร้เดียงสา บริสุทธิ์",
    answers: ["innocent"],
    details: {
      "innocent": "(adj.) ไร้เดียงสา บริสุทธิ์"
    }
  },
  {
    thai: "จุดกําเนิด",
    answers: ["origin"],
    details: {
      "origin": "(n.) จุดกําเนิด"
    }
  },
  {
    thai: "นิสัย",
    answers: ["habit"],
    details: {
      "habit": "(n.) นิสัย"
    }
  },
  {
    thai: "ปัจจัย",
    answers: ["factor"],
    details: {
      "factor": "(n.) ปัจจัย"
    }
  },
  {
    thai: "มูลค่า",
    answers: ["worth"],
    details: {
      "worth": "(n.) มูลค่า"
    }
  },
  {
    thai: "ภาระ",
    answers: ["burden"],
    details: {
      "burden": "(n.) ภาระ"
    }
  },
  {
    thai: "ดูดซับ",
    answers: ["absorb"],
    details: {
      "absorb": "(v.) ดูดซับ"
    }
  },
  {
    thai: "แจ้งให้ทราบ",
    answers: ["notify"],
    details: {
      "notify": "(v.) แจ้งให้ทราบ"
    }
  },
  {
    thai: "ทําให้ผิดหวัง",
    answers: ["disappoint"],
    details: {
      "disappoint": "(v.) ทําให้ผิดหวัง"
    }
  },
  {
    thai: "ประสบความสําเร็จ",
    answers: ["succeed"],
    details: {
      "succeed": "(v.) ประสบความสําเร็จ"
    }
  },
  {
    thai: "ความวิตกกังวล",
    answers: ["anxiety"],
    details: {
      "anxiety": "(n.) ความวิตกกังวล"
    }
  },
  {
    thai: "เสื้อผ้า",
    answers: ["garment"],
    details: {
      "garment": "(n.) เสื้อผ้า"
    }
  },
  {
    thai: "ไร้ที่ติ",
    answers: ["flawless", "impeccable"],
    details: {
      "flawless": "(adj.) ไร้ที่ติ",
      "impeccable": "(adj.) ไร้ที่ติ"
    }
  },
  {
    thai: "อิจฉา",
    answers: ["envious", "jealous"],
    details: {
      "envious": "(adj.) อิจฉา",
      "jealous": "(adj.) อิจฉา"
    }
  },
  {
    thai: "เชื่อถือได้ ไว้วางใจได้",
    answers: ["reliable", "dependable"],
    details: {
      "reliable": "(adj.) เชื่อถือได้",
      "dependable": "(adj.) ไว้วางใจได้"
    }
  },
  {
    thai: "มาตรการ",
    answers: ["protocol"],
    details: {
      "protocol": "(n.) มาตรการ"
    }
  },
    // DAY 16
  {
    thai: "ค่อยๆ ทีละเล็กละน้อย",
    answers: ["gradually"],
    details: {
      "gradually": "(adv.) ค่อยๆ ทีละเล็กละน้อย"
    }
  },
  {
    thai: "เกลียดชัง",
    answers: ["detest", "despise", "loathe", "abhor"],
    details: {
      "detest": "(v.) เกลียดชัง",
      "despise": "(v.) ดูถูก",
      "loathe": "(v.) เกลียดชัง",
      "abhor": "(v.) เกลียดชัง"
    }
  },
  {
    thai: "ความโกรธเคือง",
    answers: ["anger", "outrage", "fury"],
    details: {
      "anger": "(n.) ความโกรธ",
      "outrage": "(n.) ความโกรธเคือง",
      "fury": "(n.) ความโกรธจัด"
    }
  },
  {
    thai: "นําเข้า",
    answers: ["import"],
    details: {
      "import": "(v.) นําเข้า"
    }
  },
  {
    thai: "ส่งออก",
    answers: ["export"],
    details: {
      "export": "(v.) ส่งออก"
    }
  },
  {
    thai: "ซึ่งมีเหตุผล ถูกต้องตามกฎหมาย",
    answers: ["valid"],
    details: {
      "valid": "(adj.) ซึ่งมีเหตุผล ถูกต้องตามกฎหมาย"
    }
  },
  {
    thai: "ดีเยี่ยม ดีเลิศ เยี่ยมยอด",
    answers: ["magnificent", "marvelous", "superb", "splendid", "terrific", "fabulous", "brilliant", "phenomenal"],
    details: {
      "magnificent": "(adj.) งดงาม",
      "marvelous": "(adj.) ยอดเยี่ยม",
      "superb": "(adj.) ดีเลิศ",
      "splendid": "(adj.) วิเศษ",
      "terrific": "(adj.) เยี่ยมยอด",
      "fabulous": "(adj.) ดีเยี่ยม",
      "brilliant": "(adj.) ฉลาดหลักแหลม",
      "phenomenal": "(adj.) พิเศษ"
    }
  },
  {
    thai: "เตรียม",
    answers: ["prepare"],
    details: {
      "prepare": "(v.) เตรียม"
    }
  },
  {
    thai: "สังเกต เฝ้าดู",
    answers: ["observe"],
    details: {
      "observe": "(v.) สังเกต เฝ้าดู"
    }
  },
  {
    thai: "ปลาย สิ้นสุด",
    answers: ["terminal"],
    details: {
      "terminal": "(adj.) ปลาย สิ้นสุด"
    }
  },
  {
    thai: "งานวิจัย การศึกษา",
    answers: ["research", "study"],
    details: {
      "research": "(n.) งานวิจัย",
      "study": "(n.) การศึกษา"
    }
  },
  {
    thai: "ตราบใดก็ตาม",
    answers: ["as long as", "so long as"],
    details: {
      "as long as": "(conj.) ตราบใดก็ตาม",
      "so long as": "(conj.) ตราบใดก็ตาม"
    }
  },
  {
    thai: "ทําให้มั่นใจ ทําให้แน่ใจ",
    answers: ["ensure"],
    details: {
      "ensure": "(v.) ทําให้มั่นใจ ทําให้แน่ใจ"
    }
  },
  {
    thai: "ตระหนัก รับรู้",
    answers: ["realize", "aware"],
    details: {
      "realize": "(v.) ตระหนัก",
      "aware": "(adj.) รับรู้"
    }
  },
  {
    thai: "อาชญากรรม",
    answers: ["crime"],
    details: {
      "crime": "(n.) อาชญากรรม"
    }
  },
  {
    thai: "ช่วยเหลือ ความช่วยเหลือ",
    answers: ["aid"],
    details: {
      "aid": "(v., n.) ช่วยเหลือ ความช่วยเหลือ"
    }
  },
  {
    thai: "แนวหน้า หัวแถว",
    answers: ["forefront"],
    details: {
      "forefront": "(n.) แนวหน้า หัวแถว"
    }
  },
  {
    thai: "ปริมาณ จํานวน",
    answers: ["quantity"],
    details: {
      "quantity": "(n.) ปริมาณ จํานวน"
    }
  },
  {
    thai: "ประเภท (หนัง, เพลง, ศิลปะ)",
    answers: ["genre"],
    details: {
      "genre": "(n.) ประเภท (หนัง, เพลง, ศิลปะ)"
    }
  },
  {
    thai: "กว้างใหญ่",
    answers: ["vast"],
    details: {
      "vast": "(adj.) กว้างใหญ่"
    }
  },
  {
    thai: "ภาพลักษณ์ การปรากฏ",
    answers: ["appearance"],
    details: {
      "appearance": "(n.) ภาพลักษณ์ การปรากฏ"
    }
  },
  {
    thai: "คุณค่า มูลค่า",
    answers: ["value"],
    details: {
      "value": "(n.) คุณค่า มูลค่า"
    }
  },
  {
    thai: "ระลึก หวนคิด เรียกกลับ นํากลับ",
    answers: ["recall"],
    details: {
      "recall": "(v.) ระลึก หวนคิด เรียกกลับ นํากลับ"
    }
  },
  {
    thai: "ที่มีความรู้มาก รอบรู้",
    answers: ["knowledgeable"],
    details: {
      "knowledgeable": "(adj.) ที่มีความรู้มาก รอบรู้"
    }
  },
  {
    thai: "ประกาศ",
    answers: ["declare", "announce", "proclaim"],
    details: {
      "declare": "(v.) ประกาศ",
      "announce": "(v.) ประกาศ",
      "proclaim": "(v.) ประกาศ"
    }
  },
  {
    thai: "จัดสรร ปันส่วน",
    answers: ["allocate"],
    details: {
      "allocate": "(v.) จัดสรร ปันส่วน"
    }
  },
  {
    thai: "ชํานาญ เชี่ยวชาญ",
    answers: ["adept"],
    details: {
      "adept": "(adj.) ชํานาญ เชี่ยวชาญ"
    }
  },
  {
    thai: "ขาดความสามารถ งุ่มง่าม",
    answers: ["inept"],
    details: {
      "inept": "(adj.) ขาดความสามารถ งุ่มง่าม"
    }
  },
  {
    thai: "ความยากจน",
    answers: ["poverty"],
    details: {
      "poverty": "(n.) ความยากจน"
    }
  },
  {
    thai: "สํารวจ",
    answers: ["explore"],
    details: {
      "explore": "(v.) สํารวจ"
    }
  },

  // DAY 17
  {
    thai: "ท่ามกลาง",
    answers: ["among", "amid"],
    details: {
      "among": "(prep.) ท่ามกลาง",
      "amid": "(prep.) ท่ามกลาง"
    }
  },
  {
    thai: "บทบาท",
    answers: ["role"],
    details: {
      "role": "(n.) บทบาท"
    }
  },
  {
    thai: "ข้อบ่งชี้ สัญญาณ",
    answers: ["indication"],
    details: {
      "indication": "(n.) ข้อบ่งชี้ สัญญาณ"
    }
  },
  {
    thai: "นําไปสู่ในทางที่ผิด ทําให้เข้าใจผิด",
    answers: ["mislead"],
    details: {
      "mislead": "(v.) นําไปสู่ในทางที่ผิด ทําให้เข้าใจผิด"
    }
  },
  {
    thai: "พูดเกินจริง",
    answers: ["exaggerate", "overstate"],
    details: {
      "exaggerate": "(v.) พูดเกินจริง",
      "overstate": "(v.) พูดเกินจริง"
    }
  },
  {
    thai: "สรรหาคนเข้าทํางาน",
    answers: ["recruit"],
    details: {
      "recruit": "(v.) สรรหาคนเข้าทํางาน"
    }
  },
  {
    thai: "ที่ทันสมัย เป็นที่นิยม",
    answers: ["fashionable"],
    details: {
      "fashionable": "(adj.) ที่ทันสมัย เป็นที่นิยม"
    }
  },
  {
    thai: "ขึ้นๆลงๆ เปลี่ยนแปลง",
    answers: ["fluctuate"],
    details: {
      "fluctuate": "(v.) ขึ้นๆลงๆ เปลี่ยนแปลง"
    }
  },
  {
    thai: "กระตุ้น ทําให้เกิด",
    answers: ["stimulate", "trigger", "spark", "activate"],
    details: {
      "stimulate": "(v.) กระตุ้น",
      "trigger": "(v.) ก่อให้เกิด",
      "spark": "(v.) กระตุ้น",
      "activate": "(v.) ทําให้เกิด"
    }
  },
  {
    thai: "ทรัพยากร",
    answers: ["resource"],
    details: {
      "resource": "(n.) ทรัพยากร"
    }
  },
  {
    thai: "เชี่ยวชาญ เฉพาะทาง",
    answers: ["specialize"],
    details: {
      "specialize": "(v.) เชี่ยวชาญ เฉพาะทาง"
    }
  },
  {
    thai: "ยาก ลําบาก อดทน",
    answers: ["tough"],
    details: {
      "tough": "(adj.) ยาก ลําบาก อดทน"
    }
  },
  {
    thai: "ทําให้มีพลังงาน",
    answers: ["energize"],
    details: {
      "energize": "(v.) ทําให้มีพลังงาน"
    }
  },
  {
    thai: "ลาออก",
    answers: ["resign"],
    details: {
      "resign": "(v.) ลาออก"
    }
  },
  {
    thai: "ทั้งหมด / สุทธิ",
    answers: ["gross"],
    details: {
      "gross": "(adj.) ทั้งหมด / สุทธิ"
    }
  },
  {
    thai: "เปลี่ยน เปลี่ยนไปเป็น",
    answers: ["convert"],
    details: {
      "convert": "(v.) เปลี่ยน เปลี่ยนไปเป็น"
    }
  },
  {
    thai: "หยุดยั้ง ปราบปราม",
    answers: ["suppress"],
    details: {
      "suppress": "(v.) หยุดยั้ง ปราบปราม"
    }
  },
  {
    thai: "สร้าง ก่อสร้าง",
    answers: ["construct"],
    details: {
      "construct": "(v.) สร้าง ก่อสร้าง"
    }
  },
  {
    thai: "หลักการ คุณสมบัติ",
    answers: ["principle"],
    details: {
      "principle": "(n.) หลักการ คุณสมบัติ"
    }
  },
  {
    thai: "ครูใหญ่ สําคัญ",
    answers: ["principal"],
    details: {
      "principal": "(n., adj.) ครูใหญ่ สําคัญ"
    }
  },
  {
    thai: "มั่นใจ",
    answers: ["confident"],
    details: {
      "confident": "(adj.) มั่นใจ"
    }
  },
  {
    thai: "แสดง ปฏิบัติ ทํา",
    answers: ["perform"],
    details: {
      "perform": "(v.) แสดง ปฏิบัติ ทํา"
    }
  },
  {
    thai: "องค์กร สถาบัน",
    answers: ["institution"],
    details: {
      "institution": "(n.) องค์กร สถาบัน"
    }
  },
  {
    thai: "ความเท่ากัน ความเสมอเหมือนกัน",
    answers: ["equivalent"],
    details: {
      "equivalent": "(n.) ความเท่ากัน ความเสมอเหมือนกัน"
    }
  },
  {
    thai: "ตรงกันข้าม",
    answers: ["contrary"],
    details: {
      "contrary": "(adj.) ตรงกันข้าม"
    }
  },
  {
    thai: "อคติ ลําเอียง",
    answers: ["bias"],
    details: {
      "bias": "(n.) อคติ ลําเอียง"
    }
  },
  {
    thai: "ทะเยอทะยาน",
    answers: ["ambitious"],
    details: {
      "ambitious": "(adj.) ทะเยอทะยาน"
    }
  },
  {
    thai: "กระตือรือร้น",
    answers: ["enthusiastic"],
    details: {
      "enthusiastic": "(adj.) กระตือรือร้น"
    }
  },
  {
    thai: "ที่อ่อนไหว ชวนคิด สะเทือนอารมณ์",
    answers: ["sentimental"],
    details: {
      "sentimental": "(adj.) ที่อ่อนไหว ชวนคิด สะเทือนอารมณ์"
    }
  },
  {
    thai: "จับ ฉวย",
    answers: ["seize"],
    details: {
      "seize": "(v.) จับ ฉวย"
    }
  },

  // DAY 18
  {
    thai: "เสียชีวิต",
    answers: ["decease"],
    details: {
      "decease": "(v.) เสียชีวิต"
    }
  },
  {
    thai: "จ้างงาน",
    answers: ["hire", "employ", "recruit"],
    details: {
      "hire": "(v.) จ้างงาน",
      "employ": "(v.) จ้างงาน",
      "recruit": "(v.) จ้างงาน"
    }
  },
  {
    thai: "ทําลายล้าง ทําให้ท่วมทันด้วยความรู้สึก",
    answers: ["devastate"],
    details: {
      "devastate": "(v.) ทําลายล้าง ทําให้ท่วมทันด้วยความรู้สึก"
    }
  },
  {
    thai: "ทํานาย พยากรณ์",
    answers: ["predict"],
    details: {
      "predict": "(v.) ทํานาย พยากรณ์"
    }
  },
  {
    thai: "คําแนะนํา เงื่อนงํา",
    answers: ["hint", "clue"],
    details: {
      "hint": "(n.) คําแนะนํา",
      "clue": "(n.) เงื่อนงํา"
    }
  },
  {
    thai: "สิ้นหวัง หมดหวัง",
    answers: ["despairing"],
    details: {
      "despairing": "(adj.) สิ้นหวัง หมดหวัง"
    }
  },
  {
    thai: "น่าพอใจ น่าพอใจ",
    answers: ["pleasant"],
    details: {
      "pleasant": "(adj.) น่าพอใจ น่าพอใจ"
    }
  },
  {
    thai: "ที่พักอาศัย",
    answers: ["accommodation"],
    details: {
      "accommodation": "(n.) ที่พักอาศัย"
    }
  },
  {
    thai: "เกี่ยวกับอารมณ์ เจ้าอารมณ์",
    answers: ["emotional"],
    details: {
      "emotional": "(adj.) เกี่ยวกับอารมณ์ เจ้าอารมณ์"
    }
  },
  {
    thai: "ประจําปี",
    answers: ["annual"],
    details: {
      "annual": "(adj.) ประจําปี"
    }
  },
  {
    thai: "การอภิปราย การถกเถียง",
    answers: ["debate", "discussion", "argument", "dispute"],
    details: {
      "debate": "(n.) การอภิปราย",
      "discussion": "(n.) การอภิปราย",
      "argument": "(n.) การถกเถียง",
      "dispute": "(n.) การโต้แย้ง"
    }
  },
  {
    thai: "ความสนใจ",
    answers: ["attention"],
    details: {
      "attention": "(n.) ความสนใจ"
    }
  },
  {
    thai: "อาหารเรียกนํ้าย่อย",
    answers: ["appetizer", "starter"],
    details: {
      "appetizer": "(n.) อาหารเรียกนํ้าย่อย",
      "starter": "(n.) อาหารเรียกนํ้าย่อย"
    }
  },
  {
    thai: "มีความสุข ปิติยินดี",
    answers: ["delighted", "exhilarated", "thrilled", "exultant"],
    details: {
      "delighted": "(adj.) ดีใจ",
      "exhilarated": "(adj.) ปิติยินดี",
      "thrilled": "(adj.) ตื่นเต้น",
      "exultant": "(adj.) ดีใจมาก"
    }
  },
  {
    thai: "เป็นที่น่าสงสัย",
    answers: ["questionable"],
    details: {
      "questionable": "(adj.) เป็นที่น่าสงสัย"
    }
  },
  {
    thai: "โครงการ",
    answers: ["project"],
    details: {
      "project": "(n.) โครงการ"
    }
  },
  {
    thai: "ปฏิกิริยา การตอบสนอง",
    answers: ["reaction"],
    details: {
      "reaction": "(n.) ปฏิกิริยา การตอบสนอง"
    }
  },
  {
    thai: "แบบดั้งเดิม ตามธรรมเนียมประเพณี",
    answers: ["traditional", "conventional"],
    details: {
      "traditional": "(adj.) แบบดั้งเดิม",
      "conventional": "(adj.) ตามธรรมเนียมประเพณี"
    }
  },
  {
    thai: "หยุด ยับยั้ง",
    answers: ["cease"],
    details: {
      "cease": "(v.) หยุด ยับยั้ง"
    }
  },
  {
    thai: "ทําให้คุ้นเคย เคยชิน",
    answers: ["accustom"],
    details: {
      "accustom": "(v.) ทําให้คุ้นเคย เคยชิน"
    }
  },
  {
    thai: "ชั่วคราว",
    answers: ["temporary"],
    details: {
      "temporary": "(adj.) ชั่วคราว"
    }
  },
  {
    thai: "ความเอื้อเฟื้อ ใจกว้าง",
    answers: ["generosity"],
    details: {
      "generosity": "(n.) ความเอื้อเฟื้อ ใจกว้าง"
    }
  },
  {
    thai: "แบ่ง แบ่งแยก",
    answers: ["separate", "split", "divide"],
    details: {
      "separate": "(v.) แบ่ง",
      "split": "(v.) แบ่งแยก",
      "divide": "(v.) แบ่ง"
    }
  },
  {
    thai: "ระบบนิเวศ นิเวศวิทยา",
    answers: ["ecosystem", "ecology"],
    details: {
      "ecosystem": "(n.) ระบบนิเวศ",
      "ecology": "(n.) นิเวศวิทยา"
    }
  },
  {
    thai: "ทําให้ยืดหรือยาวออก ยืดอายุ",
    answers: ["prolong"],
    details: {
      "prolong": "(v.) ทําให้ยืดหรือยาวออก ยืดอายุ"
    }
  },
  {
    thai: "ชื่อเสียง",
    answers: ["reputation"],
    details: {
      "reputation": "(n.) ชื่อเสียง"
    }
  },
  {
    thai: "อาณาเขต",
    answers: ["territory"],
    details: {
      "territory": "(n.) อาณาเขต"
    }
  },
  {
    thai: "เปลี่ยนแปลงตลอด",
    answers: ["dynamic"],
    details: {
      "dynamic": "(adj.) เปลี่ยนแปลงตลอด"
    }
  },
  {
    thai: "มีมนุษยธรรม",
    answers: ["humane"],
    details: {
      "humane": "(adj.) มีมนุษยธรรม"
    }
  },
  {
    thai: "ตึงเครียด",
    answers: ["uptight"],
    details: {
      "uptight": "(adj.) ตึงเครียด"
    }
  },

  // DAY 19
  {
    thai: "ส่วนประกอบ",
    answers: ["component"],
    details: {
      "component": "(n.) ส่วนประกอบ"
    }
  },
  {
    thai: "ค่าใช้จ่าย",
    answers: ["expense", "fee"],
    details: {
      "expense": "(n.) ค่าใช้จ่าย",
      "fee": "(n.) ค่าธรรมเนียม"
    }
  },
  {
    thai: "การทดลอง",
    answers: ["experiment"],
    details: {
      "experiment": "(n.) การทดลอง"
    }
  },
  {
    thai: "คิดลึกซึ้ง ไตร่ตรอง คิดถึงผู้อื่น",
    answers: ["thoughtful"],
    details: {
      "thoughtful": "(adj.) คิดลึกซึ้ง ไตร่ตรอง คิดถึงผู้อื่น"
    }
  },
  {
    thai: "ไม่สิ้นสุด",
    answers: ["infinite"],
    details: {
      "infinite": "(adj.) ไม่สิ้นสุด"
    }
  },
  {
    thai: "คำร้อง คำอ้อนวอน",
    answers: ["plea"],
    details: {
      "plea": "(n.) คำร้อง คำอ้อนวอน"
    }
  },
  {
    thai: "เหนื่อยล้า หมดแรง",
    answers: ["exhausted"],
    details: {
      "exhausted": "(adj.) เหนื่อยล้า หมดแรง"
    }
  },
  {
    thai: "ความหลากหลาย",
    answers: ["diversity", "variety"],
    details: {
      "diversity": "(n.) ความหลากหลาย",
      "variety": "(n.) ความหลากหลาย"
    }
  },
  {
    thai: "ละเอียดครบถ้วน",
    answers: ["thorough"],
    details: {
      "thorough": "(adj.) ละเอียดครบถ้วน"
    }
  },
  {
    thai: "ยอม ให้ผลผลิต",
    answers: ["yield"],
    details: {
      "yield": "(v.) ยอม ให้ผลผลิต"
    }
  },
  {
    thai: "ข่มขู่",
    answers: ["intimidate"],
    details: {
      "intimidate": "(v.) ข่มขู่"
    }
  },
  {
    thai: "ความไม่เห็นด้วย",
    answers: ["disagreement"],
    details: {
      "disagreement": "(n.) ความไม่เห็นด้วย"
    }
  },
  {
    thai: "เล็ก",
    answers: ["mini", "minute", "minuscule", "miniature", "tiny"],
    details: {
      "mini": "(adj.) เล็ก",
      "minute": "(adj.) เล็กมาก",
      "minuscule": "(adj.) เล็กมาก",
      "miniature": "(adj.) เล็ก",
      "tiny": "(adj.) เล็กมาก"
    }
  },
  {
    thai: "ถูกกฎหมาย เกี่ยวกับกฎหมาย",
    answers: ["legal"],
    details: {
      "legal": "(adj.) ถูกกฎหมาย เกี่ยวกับกฎหมาย"
    }
  },
  {
    thai: "น่าสงสัย มีพิรุธ",
    answers: ["suspicious"],
    details: {
      "suspicious": "(adj.) น่าสงสัย มีพิรุธ"
    }
  },
  {
    thai: "ช่วย",
    answers: ["assist"],
    details: {
      "assist": "(v.) ช่วย"
    }
  },
  {
    thai: "ทําให้ชัดเจน",
    answers: ["clarify", "illuminate", "elucidate"],
    details: {
      "clarify": "(v.) ทําให้ชัดเจน",
      "illuminate": "(v.) อธิบายให้เข้าใจ",
      "elucidate": "(v.) อธิบายให้ชัดเจน"
    }
  },
  {
    thai: "แท้จริง จริงใจ",
    answers: ["genuine"],
    details: {
      "genuine": "(adj.) แท้จริง จริงใจ"
    }
  },
  {
    thai: "ยอมรับ(ความจริง) สารภาพ",
    answers: ["admit"],
    details: {
      "admit": "(v.) ยอมรับ(ความจริง) สารภาพ"
    }
  },
  {
    thai: "แรงงาน",
    answers: ["labor"],
    details: {
      "labor": "(n.) แรงงาน"
    }
  },
  {
    thai: "การปนเปื้อน",
    answers: ["contamination"],
    details: {
      "contamination": "(n.) การปนเปื้อน"
    }
  },
  {
    thai: "หาที่ตั้ง หาตําแหน่ง",
    answers: ["locate"],
    details: {
      "locate": "(v.) หาที่ตั้ง หาตําแหน่ง"
    }
  },
  {
    thai: "ระวัง",
    answers: ["beware"],
    details: {
      "beware": "(v.) ระวัง"
    }
  },
  {
    thai: "โดยสมัครใจ",
    answers: ["voluntary"],
    details: {
      "voluntary": "(adj.) โดยสมัครใจ"
    }
  },
  {
    thai: "หงุดหงิด เชื่อใจ รําคาญ",
    answers: ["frustrated", "irritated"],
    details: {
      "frustrated": "(adj.) หงุดหงิด",
      "irritated": "(adj.) รําคาญ"
    }
  },
  {
    thai: "ใส่ใจ เอาใจใส่",
    answers: ["attentive"],
    details: {
      "attentive": "(adj.) ใส่ใจ เอาใจใส่"
    }
  },
  {
    thai: "รายได้ เงินเดือน",
    answers: ["income", "salary"],
    details: {
      "income": "(n.) รายได้",
      "salary": "(n.) เงินเดือน"
    }
  },
  {
    thai: "ทําให้ติดยา ทําให้เสพติด",
    answers: ["addictive"],
    details: {
      "addictive": "(adj.) ทําให้ติดยา ทําให้เสพติด"
    }
  },
  {
    thai: "ซึ่งไม่มีประโยชน์ ซึ่งไม่ได้ผล",
    answers: ["useless"],
    details: {
      "useless": "(adj.) ซึ่งไม่มีประโยชน์ ซึ่งไม่ได้ผล"
    }
  },
  {
    thai: "การเลือกตั้ง",
    answers: ["election"],
    details: {
      "election": "(n.) การเลือกตั้ง"
    }
  },

  // DAY 20
  {
    thai: "แทนที่จะ",
    answers: ["rather than", "instead of"],
    details: {
      "rather than": "(conj.) แทนที่จะ",
      "instead of": "(prep.) แทนที่จะ"
    }
  },
  {
    thai: "เป็นไปตามธรรมชาติ ไม่ได้วางแผน",
    answers: ["spontaneous"],
    details: {
      "spontaneous": "(adj.) เป็นไปตามธรรมชาติ ไม่ได้วางแผน"
    }
  },
  {
    thai: "การลดราคา ส่วนลด",
    answers: ["discount"],
    details: {
      "discount": "(n.) การลดราคา ส่วนลด"
    }
  },
  {
    thai: "หลอกลวง",
    answers: ["deceive"],
    details: {
      "deceive": "(v.) หลอกลวง"
    }
  },
  {
    thai: "ที่มีชื่อเสียง โด่งดัง",
    answers: ["well known", "renowned", "celebrated"],
    details: {
      "well known": "(adj.) ที่มีชื่อเสียง",
      "renowned": "(adj.) โด่งดัง",
      "celebrated": "(adj.) มีชื่อเสียง"
    }
  },
  {
    thai: "ความลึกลับ",
    answers: ["mystery"],
    details: {
      "mystery": "(n.) ความลึกลับ"
    }
  },
  {
    thai: "ส่ง เสนอ",
    answers: ["submit"],
    details: {
      "submit": "(v.) ส่ง เสนอ"
    }
  },
  {
    thai: "แก้ปัญหา ตัดสินใจ",
    answers: ["resolve"],
    details: {
      "resolve": "(v.) แก้ปัญหา ตัดสินใจ"
    }
  },
  {
    thai: "ซับซ้อน ละเอียด",
    answers: ["intricate"],
    details: {
      "intricate": "(adj.) ซับซ้อน ละเอียด"
    }
  },
  {
    thai: "ขาดแคลน",
    answers: ["lack"],
    details: {
      "lack": "(n.) ขาดแคลน"
    }
  },
  {
    thai: "ตั้งอยู่",
    answers: ["situate"],
    details: {
      "situate": "(v.) ตั้งอยู่"
    }
  },
  {
    thai: "ได้รับ",
    answers: ["acquire", "obtain", "attain"],
    details: {
      "acquire": "(v.) ได้รับ",
      "obtain": "(v.) ได้รับ",
      "attain": "(v.) บรรลุ"
    }
  },
  {
    thai: "ลังเล",
    answers: ["hesitant", "reluctant"],
    details: {
      "hesitant": "(adj.) ลังเล",
      "reluctant": "(adj.) ลังเล"
    }
  },
  {
    thai: "บังคับ",
    answers: ["force", "coerce", "oblige"],
    details: {
      "force": "(v.) บังคับ",
      "coerce": "(v.) บังคับ",
      "oblige": "(v.) บังคับ"
    }
  },
  {
    thai: "ปรับตัว ดัดแปลง ทําให้เหมาะ",
    answers: ["adapt"],
    details: {
      "adapt": "(v.) ปรับตัว ดัดแปลง ทําให้เหมาะ"
    }
  },
  {
    thai: "การจัดวางองค์ประกอบ",
    answers: ["composition", "arrangement", "configuration"],
    details: {
      "composition": "(n.) การจัดวางองค์ประกอบ",
      "arrangement": "(n.) การจัดเรียง",
      "configuration": "(n.) การจัดวาง"
    }
  },
  {
    thai: "แทบจะไม่ แทบไม่",
    answers: ["barely", "hardly", "rarely"],
    details: {
      "barely": "(adv.) แทบจะไม่",
      "hardly": "(adv.) แทบไม่",
      "rarely": "(adv.) แทบไม่"
    }
  },
  {
    thai: "ทําร้าย โจมตี",
    answers: ["assault"],
    details: {
      "assault": "(v.) ทําร้าย โจมตี"
    }
  },
  {
    thai: "โดยเฉลี่ย กลางๆ",
    answers: ["average"],
    details: {
      "average": "(adj.) โดยเฉลี่ย กลางๆ"
    }
  },
  {
    thai: "ถึงแม้ (ต่อด้วยประโยค)",
    answers: ["although", "though", "even though"],
    details: {
      "although": "(conj.) ถึงแม้",
      "though": "(conj.) ถึงแม้",
      "even though": "(conj.) ถึงแม้"
    }
  },
  {
    thai: "ถึงแม้ (ต่อด้วยคํานาม/-ing)",
    answers: ["in spite of", "despite"],
    details: {
      "in spite of": "(prep.) ถึงแม้",
      "despite": "(prep.) ถึงแม้"
    }
  },
  {
    thai: "กระทําผิด ผูกพัน สัญญา",
    answers: ["commit"],
    details: {
      "commit": "(v.) กระทําผิด ผูกพัน สัญญา"
    }
  },
  {
    thai: "สร้าง แสดงให้เห็น ก่อตั้ง",
    answers: ["establish"],
    details: {
      "establish": "(v.) สร้าง แสดงให้เห็น ก่อตั้ง"
    }
  },
  {
    thai: "ปลอดภัย มั่นคง",
    answers: ["secure"],
    details: {
      "secure": "(adj.) ปลอดภัย มั่นคง"
    }
  },
  {
    thai: "ทําให้ไม่มีความสําคัญ",
    answers: ["marginalize"],
    details: {
      "marginalize": "(v.) ทําให้ไม่มีความสําคัญ"
    }
  },
  {
    thai: "การประพฤติผิด",
    answers: ["misconduct"],
    details: {
      "misconduct": "(n.) การประพฤติผิด"
    }
  },
  {
    thai: "รบกวน ทําให้หยุดชะงัก",
    answers: ["disrupt"],
    details: {
      "disrupt": "(v.) รบกวน ทําให้หยุดชะงัก"
    }
  },
  {
    thai: "สุ่ม",
    answers: ["random"],
    details: {
      "random": "(adj.) สุ่ม"
    }
  },
  {
    thai: "อุปกรณ์เครื่องใช้ ลงมือทํา",
    answers: ["implement"],
    details: {
      "implement": "(n., v.) อุปกรณ์เครื่องใช้ ลงมือทํา"
    }
  },
  {
    thai: "วินัย",
    answers: ["discipline"],
    details: {
      "discipline": "(n.) วินัย"
    }
  },

  // DAY 21
  {
    thai: "ข้อผูกพัน สัญญา",
    answers: ["pledge"],
    details: {
      "pledge": "(n.) ข้อผูกพัน สัญญา"
    }
  },
  {
    thai: "ที่ครอบคลุม",
    answers: ["comprehensive"],
    details: {
      "comprehensive": "(adj.) ที่ครอบคลุม"
    }
  },
  {
    thai: "ความเข้าใจ",
    answers: ["comprehension"],
    details: {
      "comprehension": "(n.) ความเข้าใจ"
    }
  },
  {
    thai: "ดังนั้น ตามนั้น",
    answers: ["accordingly"],
    details: {
      "accordingly": "(adv.) ดังนั้น ตามนั้น"
    }
  },
  {
    thai: "ผู้ประกอบการ",
    answers: ["entrepreneur"],
    details: {
      "entrepreneur": "(n.) ผู้ประกอบการ"
    }
  },
  {
    thai: "การโต้แย้ง การโต้เถียง",
    answers: ["controversy"],
    details: {
      "controversy": "(n.) การโต้แย้ง การโต้เถียง"
    }
  },
  {
    thai: "เครื่องมือ",
    answers: ["tool", "device"],
    details: {
      "tool": "(n.) เครื่องมือ",
      "device": "(n.) อุปกรณ์"
    }
  },
  {
    thai: "แพง",
    answers: ["costly"],
    details: {
      "costly": "(adj.) แพง"
    }
  },
  {
    thai: "หายไป สาบสูญ",
    answers: ["disappear", "vanish"],
    details: {
      "disappear": "(v.) หายไป",
      "vanish": "(v.) สาบสูญ"
    }
  },
  {
    thai: "นําไปใช้ได้จริง",
    answers: ["practical"],
    details: {
      "practical": "(adj.) นําไปใช้ได้จริง"
    }
  },
  {
    thai: "ผู้เข้าร่วม",
    answers: ["participant"],
    details: {
      "participant": "(n.) ผู้เข้าร่วม"
    }
  },
  {
    thai: "โต้เถียง ทะเลาะ",
    answers: ["quarrel"],
    details: {
      "quarrel": "(v.) โต้เถียง ทะเลาะ"
    }
  },
  {
    thai: "น่าหลงใหล น่าค้นหา น่าสนใจ",
    answers: ["fascinating", "captivating", "intriguing"],
    details: {
      "fascinating": "(adj.) น่าหลงใหล",
      "captivating": "(adj.) น่าค้นหา",
      "intriguing": "(adj.) น่าสนใจ"
    }
  },
  {
    thai: "ความเห็นส่วนใหญ่",
    answers: ["consensus"],
    details: {
      "consensus": "(n.) ความเห็นส่วนใหญ่"
    }
  },
  {
    thai: "เกี่ยวกับการเงิน",
    answers: ["financial"],
    details: {
      "financial": "(adj.) เกี่ยวกับการเงิน"
    }
  },
  {
    thai: "จัดการ บิดเบือน ควบคุม",
    answers: ["manipulate"],
    details: {
      "manipulate": "(v.) จัดการ บิดเบือน ควบคุม"
    }
  },
  {
    thai: "ความรู้สึกสัมผัส",
    answers: ["sensation"],
    details: {
      "sensation": "(n.) ความรู้สึกสัมผัส"
    }
  },
  {
    thai: "การนัดหมาย การแต่งตั้ง",
    answers: ["appointment"],
    details: {
      "appointment": "(n.) การนัดหมาย การแต่งตั้ง"
    }
  },
  {
    thai: "ระงับ ยับยั้ง",
    answers: ["withhold"],
    details: {
      "withhold": "(v.) ระงับ ยับยั้ง"
    }
  },
  {
    thai: "เหลือเชื่อ ไม่น่าเชื่อ",
    answers: ["incredible"],
    details: {
      "incredible": "(adj.) เหลือเชื่อ ไม่น่าเชื่อ"
    }
  },
  {
    thai: "เป็นเจ้าของ ครอบครอง",
    answers: ["possess"],
    details: {
      "possess": "(v.) เป็นเจ้าของ ครอบครอง"
    }
  },
  {
    thai: "ตําหนิ ว่ากล่าว",
    answers: ["reprimand"],
    details: {
      "reprimand": "(v.) ตําหนิ ว่ากล่าว"
    }
  },
  {
    thai: "ความแตกต่างเล็กน้อย",
    answers: ["nuance"],
    details: {
      "nuance": "(n.) ความแตกต่างเล็กน้อย"
    }
  },
  {
    thai: "การรบกวน การทําให้รําคาญ",
    answers: ["nuisance"],
    details: {
      "nuisance": "(n.) การรบกวน การทําให้รําคาญ"
    }
  },
  {
    thai: "สั่งสอน ให้คําสั่ง",
    answers: ["instruct"],
    details: {
      "instruct": "(v.) สั่งสอน ให้คําสั่ง"
    }
  },
  {
    thai: "เปลี่ยนแปลง",
    answers: ["transform"],
    details: {
      "transform": "(v.) เปลี่ยนแปลง"
    }
  },
  {
    thai: "พยาน",
    answers: ["witness"],
    details: {
      "witness": "(n.) พยาน"
    }
  },
  {
    thai: "คาดเดา",
    answers: ["speculate"],
    details: {
      "speculate": "(v.) คาดเดา"
    }
  },
  {
    thai: "เช่น รวมไปถึง",
    answers: ["such as", "including"],
    details: {
      "such as": "(phrase) เช่น",
      "including": "(prep.) รวมไปถึง"
    }
  },
  {
    thai: "แยกประเภท จัดหมวดหมู่",
    answers: ["classify"],
    details: {
      "classify": "(v.) แยกประเภท จัดหมวดหมู่"
    }
  },
  {
    thai: "รัฐ สภาพ สถานการณ์",
    answers: ["state"],
    details: {
      "state": "(n.) รัฐ สภาพ สถานการณ์"
    }
  },

  // DAY 22
  {
    thai: "หายาก",
    answers: ["rare"],
    details: {
      "rare": "(adj.) หายาก"
    }
  },
  {
    thai: "น่ารังเกียจ",
    answers: ["disgusting", "revolting", "repulsive", "hideous"],
    details: {
      "disgusting": "(adj.) น่ารังเกียจ",
      "revolting": "(adj.) น่ารังเกียจ",
      "repulsive": "(adj.) น่ารังเกียจ",
      "hideous": "(adj.) น่าเกลียด"
    }
  },
  {
    thai: "เกษตรกรรม",
    answers: ["agriculture"],
    details: {
      "agriculture": "(n.) เกษตรกรรม"
    }
  },
  {
    thai: "ดั้งเดิม ที่เป็นพื้นฐาน",
    answers: ["primitive"],
    details: {
      "primitive": "(adj.) ดั้งเดิม ที่เป็นพื้นฐาน"
    }
  },
  {
    thai: "ทําใหม่ ทําสําเนา สืบพันธุ์",
    answers: ["reproduce"],
    details: {
      "reproduce": "(v.) ทําใหม่ ทําสําเนา สืบพันธุ์"
    }
  },
  {
    thai: "หลบหนี หลีกเลี่ยง",
    answers: ["evade"],
    details: {
      "evade": "(v.) หลบหนี หลีกเลี่ยง"
    }
  },
  {
    thai: "การหลอกลวง",
    answers: ["deception", "deceit"],
    details: {
      "deception": "(n.) การหลอกลวง",
      "deceit": "(n.) การหลอกลวง"
    }
  },
  {
    thai: "กรณี ตัวอย่าง",
    answers: ["instance"],
    details: {
      "instance": "(n.) กรณี ตัวอย่าง"
    }
  },
  {
    thai: "ล้ำค่า มีคุณค่า",
    answers: ["precious"],
    details: {
      "precious": "(adj.) ล้ำค่า มีคุณค่า"
    }
  },
  {
    thai: "คนเสแสร้ง (พูดอย่างทําอย่าง)",
    answers: ["hypocrite"],
    details: {
      "hypocrite": "(n.) คนเสแสร้ง"
    }
  },
  {
    thai: "โดยสัญชาตญาณ",
    answers: ["instinctive", "intuitive"],
    details: {
      "instinctive": "(adj.) โดยสัญชาตญาณ",
      "intuitive": "(adj.) โดยสัญชาตญาณ"
    }
  },
  {
    thai: "ไม่พอใจ",
    answers: ["displease"],
    details: {
      "displease": "(v.) ไม่พอใจ"
    }
  },
  {
    thai: "ซึ่งเห็นได้ชัดเจน ซึ่งโดดเด่น",
    answers: ["eminent", "prominent", "distinguished", "outstanding"],
    details: {
      "eminent": "(adj.) ซึ่งเห็นได้ชัดเจน",
      "prominent": "(adj.) ซึ่งโดดเด่น",
      "distinguished": "(adj.) ซึ่งโดดเด่น",
      "outstanding": "(adj.) ซึ่งโดดเด่น"
    }
  },
  {
    thai: "ในความเป็นจริงแล้ว",
    answers: ["in fact"],
    details: {
      "in fact": "(phrase) ในความเป็นจริงแล้ว"
    }
  },
  {
    thai: "ตรวจสอบ ควบคุม",
    answers: ["monitor"],
    details: {
      "monitor": "(v.) ตรวจสอบ ควบคุม"
    }
  },
  {
    thai: "ความกลัว โรคกลัว",
    answers: ["phobia"],
    details: {
      "phobia": "(n.) ความกลัว โรคกลัว"
    }
  },
  {
    thai: "ซึ่งเป็นศัตรู",
    answers: ["hostile"],
    details: {
      "hostile": "(adj.) ซึ่งเป็นศัตรู"
    }
  },
  {
    thai: "ความเป็นมิตร การต้อนรับ",
    answers: ["hospitality"],
    details: {
      "hospitality": "(n.) ความเป็นมิตร การต้อนรับ"
    }
  },
  {
    thai: "สําคัญที่สุด หน้าสุด",
    answers: ["foremost"],
    details: {
      "foremost": "(adj.) สําคัญที่สุด หน้าสุด"
    }
  },
  {
    thai: "ตํานาน",
    answers: ["myth"],
    details: {
      "myth": "(n.) ตํานาน"
    }
  },
  {
    thai: "คณะกรรมการ",
    answers: ["committee"],
    details: {
      "committee": "(n.) คณะกรรมการ"
    }
  },
  {
    thai: "คุ้นเคย",
    answers: ["familiar"],
    details: {
      "familiar": "(adj.) คุ้นเคย"
    }
  },
  {
    thai: "ซึ่งเป็นจริง (อยู่ในโลกความจริง) เหมือนจริง",
    answers: ["realistic"],
    details: {
      "realistic": "(adj.) ซึ่งเป็นจริง (อยู่ในโลกความจริง) เหมือนจริง"
    }
  },
  {
    thai: "การเสแสร้ง",
    answers: ["pretense"],
    details: {
      "pretense": "(n.) การเสแสร้ง"
    }
  },
  {
    thai: "บรรเทา ทําให้โล่งใจ",
    answers: ["relieve"],
    details: {
      "relieve": "(v.) บรรเทา ทําให้โล่งใจ"
    }
  },
  {
    thai: "เกินขนาด",
    answers: ["overdose"],
    details: {
      "overdose": "(n.) เกินขนาด"
    }
  },
  {
    thai: "การจอง",
    answers: ["reservation"],
    details: {
      "reservation": "(n.) การจอง"
    }
  },
  {
    thai: "การขาดแคลน",
    answers: ["shortage"],
    details: {
      "shortage": "(n.) การขาดแคลน"
    }
  },
  {
    thai: "ขัดขวาง กีดขวาง ยับยั้ง เป็นอุปสรรค",
    answers: ["hinder", "inhibit", "encumber", "impede"],
    details: {
      "hinder": "(v.) ขัดขวาง",
      "inhibit": "(v.) ยับยั้ง",
      "encumber": "(v.) กีดขวาง",
      "impede": "(v.) เป็นอุปสรรค"
    }
  },
  {
    thai: "เสียสละ",
    answers: ["sacrifice"],
    details: {
      "sacrifice": "(v.) เสียสละ"
    }
  },

  // DAY 23
  {
    thai: "ต่อรองราคา",
    answers: ["bargain"],
    details: {
      "bargain": "(v.) ต่อรองราคา"
    }
  },
  {
    thai: "มีสติ",
    answers: ["mindful"],
    details: {
      "mindful": "(adj.) มีสติ"
    }
  },
  {
    thai: "มหาเศรษฐี",
    answers: ["billionaire"],
    details: {
      "billionaire": "(n.) มหาเศรษฐี"
    }
  },
  {
    thai: "สถานการณ์เลวร้าย ภาวะคับขัน",
    answers: ["plight"],
    details: {
      "plight": "(n.) สถานการณ์เลวร้าย ภาวะคับขัน"
    }
  },
  {
    thai: "ก้าวผ่าน",
    answers: ["overcome"],
    details: {
      "overcome": "(v.) ก้าวผ่าน"
    }
  },
  {
    thai: "ฟื้นฟู ซ่อมแซม",
    answers: ["restore"],
    details: {
      "restore": "(v.) ฟื้นฟู ซ่อมแซม"
    }
  },
  {
    thai: "แรงบันดาลใจ",
    answers: ["inspiration"],
    details: {
      "inspiration": "(n.) แรงบันดาลใจ"
    }
  },
  {
    thai: "ผู้อยู่อาศัย เกี่ยวกับที่พักอาศัย",
    answers: ["resident"],
    details: {
      "resident": "(n., adj.) ผู้อยู่อาศัย เกี่ยวกับที่พักอาศัย"
    }
  },
  {
    thai: "ประหลาดใจ",
    answers: ["amazed"],
    details: {
      "amazed": "(adj.) ประหลาดใจ"
    }
  },
  {
    thai: "พื้นฐานสําคัญ",
    answers: ["fundamental", "elementary", "principal", "primary"],
    details: {
      "fundamental": "(adj.) พื้นฐานสําคัญ",
      "elementary": "(adj.) พื้นฐาน",
      "principal": "(adj.) สําคัญ",
      "primary": "(adj.) พื้นฐาน"
    }
  },
  {
    thai: "คืนเงินให้ ชดใช้",
    answers: ["refund"],
    details: {
      "refund": "(v.) คืนเงินให้ ชดใช้"
    }
  },
  {
    thai: "ลงทะเบียน",
    answers: ["register"],
    details: {
      "register": "(v.) ลงทะเบียน"
    }
  },
  {
    thai: "ทัศนคติ",
    answers: ["attitude"],
    details: {
      "attitude": "(n.) ทัศนคติ"
    }
  },
  {
    thai: "ไม่สําคัญ เล็กน้อย",
    answers: ["trivial"],
    details: {
      "trivial": "(adj.) ไม่สําคัญ เล็กน้อย"
    }
  },
  {
    thai: "แคบ",
    answers: ["narrow"],
    details: {
      "narrow": "(adj.) แคบ"
    }
  },
  {
    thai: "กว้าง",
    answers: ["broad", "wide"],
    details: {
      "broad": "(adj.) กว้าง",
      "wide": "(adj.) กว้าง"
    }
  },
  {
    thai: "ละเอียดอ่อน บอบบาง",
    answers: ["delicate"],
    details: {
      "delicate": "(adj.) ละเอียดอ่อน บอบบาง"
    }
  },
  {
    thai: "ความเชื่อ",
    answers: ["belief", "ideology"],
    details: {
      "belief": "(n.) ความเชื่อ",
      "ideology": "(n.) อุดมการณ์"
    }
  },
  {
    thai: "การแสดงออก",
    answers: ["expression"],
    details: {
      "expression": "(n.) การแสดงออก"
    }
  },
  {
    thai: "อยู่ก่อน มีมาก่อน",
    answers: ["precede"],
    details: {
      "precede": "(v.) อยู่ก่อน มีมาก่อน"
    }
  },
  {
    thai: "ท่วมท้น",
    answers: ["overwhelm"],
    details: {
      "overwhelm": "(v.) ท่วมท้น"
    }
  },
  {
    thai: "โบราณ เก่าแก่",
    answers: ["ancient", "antique"],
    details: {
      "ancient": "(adj.) โบราณ",
      "antique": "(adj.) เก่าแก่"
    }
  },
  {
    thai: "ยกเลิก",
    answers: ["abolish"],
    details: {
      "abolish": "(v.) ยกเลิก"
    }
  },
  {
    thai: "การเฉลิมฉลอง",
    answers: ["celebration"],
    details: {
      "celebration": "(n.) การเฉลิมฉลอง"
    }
  },
  {
    thai: "เว้นแต่ ถ้าไม่",
    answers: ["unless", "except if"],
    details: {
      "unless": "(conj.) เว้นแต่",
      "except if": "(conj.) ถ้าไม่"
    }
  },
  {
    thai: "ภาวะเงินเฟ้อ",
    answers: ["inflation"],
    details: {
      "inflation": "(n.) ภาวะเงินเฟ้อ"
    }
  },
  {
    thai: "ภาวะเศรษฐกิจตกต่ำ",
    answers: ["recession"],
    details: {
      "recession": "(n.) ภาวะเศรษฐกิจตกต่ำ"
    }
  },
  {
    thai: "เงินฝาก",
    answers: ["deposit"],
    details: {
      "deposit": "(n.) เงินฝาก"
    }
  },
  {
    thai: "ทําใหม่ ทําสําเนาใหม่",
    answers: ["replicate"],
    details: {
      "replicate": "(v.) ทําใหม่ ทําสําเนาใหม่"
    }
  },
  {
    thai: "การเหมารวม (โดยการตัดสินจากภายนอก)",
    answers: ["stereotype"],
    details: {
      "stereotype": "(n.) การเหมารวม (โดยการตัดสินจากภายนอก)"
    }
  },

  // DAY 24
  {
    thai: "อคติ",
    answers: ["prejudice"],
    details: {
      "prejudice": "(n.) อคติ"
    }
  },
  {
    thai: "ทําให้แย่ลง",
    answers: ["aggravate"],
    details: {
      "aggravate": "(v.) ทําให้แย่ลง"
    }
  },
  {
    thai: "ที่ปรึกษา ครู",
    answers: ["mentor"],
    details: {
      "mentor": "(n.) ที่ปรึกษา ครู"
    }
  },
  {
    thai: "มีความหวัง",
    answers: ["hopeful"],
    details: {
      "hopeful": "(adj.) มีความหวัง"
    }
  },
  {
    thai: "บรรเทา ลดลง",
    answers: ["alleviate"],
    details: {
      "alleviate": "(v.) บรรเทา ลดลง"
    }
  },
  {
    thai: "ส่งเสริมกัน เข้ากัน",
    answers: ["complementary"],
    details: {
      "complementary": "(adj.) ส่งเสริมกัน เข้ากัน"
    }
  },
  {
    thai: "แยกจากกัน",
    answers: ["detach"],
    details: {
      "detach": "(v.) แยกจากกัน"
    }
  },
  {
    thai: "หายนะ ภัยพิบัติ",
    answers: ["catastrophe"],
    details: {
      "catastrophe": "(n.) หายนะ ภัยพิบัติ"
    }
  },
  {
    thai: "ถอนออก ถอยกลับ",
    answers: ["retreat"],
    details: {
      "retreat": "(v.) ถอนออก ถอยกลับ"
    }
  },
  {
    thai: "ทรมาน",
    answers: ["torture"],
    details: {
      "torture": "(v.) ทรมาน"
    }
  },
  {
    thai: "ทิ้งร้าง",
    answers: ["abandoned", "desert"],
    details: {
      "abandoned": "(adj.) ถูกทิ้งร้าง",
      "desert": "(v.) ทิ้งร้าง"
    }
  },
  {
    thai: "เทียม ปลอม ประดิษฐ์ขึ้น",
    answers: ["artificial"],
    details: {
      "artificial": "(adj.) เทียม ปลอม ประดิษฐ์ขึ้น"
    }
  },
  {
    thai: "พลเรือน มีวัฒนธรรม",
    answers: ["civil"],
    details: {
      "civil": "(adj.) พลเรือน มีวัฒนธรรม"
    }
  },
  {
    thai: "ความสนุกสนาน",
    answers: ["amusement"],
    details: {
      "amusement": "(n.) ความสนุกสนาน"
    }
  },
  {
    thai: "ดูถูก ใส่ร้าย",
    answers: ["insult"],
    details: {
      "insult": "(v.) ดูถูก ใส่ร้าย"
    }
  },
  {
    thai: "ไม่สิ้นสุด",
    answers: ["endless"],
    details: {
      "endless": "(adj.) ไม่สิ้นสุด"
    }
  },
  {
    thai: "ที่สุด",
    answers: ["utmost"],
    details: {
      "utmost": "(adj.) ที่สุด"
    }
  },
  {
    thai: "กักขัง ทําให้ช้าลง",
    answers: ["detain"],
    details: {
      "detain": "(v.) กักขัง ทําให้ช้าลง"
    }
  },
  {
    thai: "ที่สามารถมองเห็นได้",
    answers: ["visible"],
    details: {
      "visible": "(adj.) ที่สามารถมองเห็นได้"
    }
  },
  {
    thai: "เป็นลงมือปฏิบัติ",
    answers: ["hands-on"],
    details: {
      "hands-on": "(adj.) เป็นลงมือปฏิบัติ"
    }
  },
  {
    thai: "การคัดลอกผลงาน",
    answers: ["plagiarism"],
    details: {
      "plagiarism": "(n.) การคัดลอกผลงาน"
    }
  },
  {
    thai: "ยึดมั่น",
    answers: ["adhere"],
    details: {
      "adhere": "(v.) ยึดมั่น"
    }
  },
  {
    thai: "ยืนยัน ตรวจสอบ",
    answers: ["verify"],
    details: {
      "verify": "(v.) ยืนยัน ตรวจสอบ"
    }
  },
  {
    thai: "ทําให้แน่น กดแน่น รัดแน่น",
    answers: ["construct"],
    details: {
      "construct": "(v.) ทําให้แน่น กดแน่น รัดแน่น"
    }
  },
  {
    thai: "ความเชื่อที่ผิด",
    answers: ["fallacy"],
    details: {
      "fallacy": "(n.) ความเชื่อที่ผิด"
    }
  },
  {
    thai: "ซึ่งเป็นระบบ",
    answers: ["systematic"],
    details: {
      "systematic": "(adj.) ซึ่งเป็นระบบ"
    }
  },
  {
    thai: "ช่วง ระยะ ขั้นตอน",
    answers: ["phase"],
    details: {
      "phase": "(n.) ช่วง ระยะ ขั้นตอน"
    }
  },
  {
    thai: "แนบ ผูก",
    answers: ["attach"],
    details: {
      "attach": "(v.) แนบ ผูก"
    }
  },
  {
    thai: "ความสม่ําเสมอ",
    answers: ["consistency"],
    details: {
      "consistency": "(n.) ความสม่ําเสมอ"
    }
  },
  {
    thai: "ระงับ ละเว้น",
    answers: ["refrain"],
    details: {
      "refrain": "(v.) ระงับ ละเว้น"
    }
  },

  // DAY 25
  {
    thai: "ยืนยัน/ทําให้มั่นใจ",
    answers: ["affirm"],
    details: {
      "affirm": "(v.) ยืนยัน/ทําให้มั่นใจ"
    }
  },
  {
    thai: "เสแสร้ง แกล้งทํา",
    answers: ["pretend"],
    details: {
      "pretend": "(v.) เสแสร้ง แกล้งทํา"
    }
  },
  {
    thai: "ผลประโยชน์ สิทธิพิเศษ",
    answers: ["perk"],
    details: {
      "perk": "(n.) ผลประโยชน์ สิทธิพิเศษ"
    }
  },
  {
    thai: "อยู่ในระดับสูงสุด",
    answers: ["supreme"],
    details: {
      "supreme": "(adj.) อยู่ในระดับสูงสุด"
    }
  },
  {
    thai: "อย่างมาก",
    answers: ["greatly", "considerably", "substantially"],
    details: {
      "greatly": "(adv.) อย่างมาก",
      "considerably": "(adv.) อย่างมาก",
      "substantially": "(adv.) อย่างมาก"
    }
  },
  {
    thai: "การทดลอง การพิจารณาคดี",
    answers: ["trial"],
    details: {
      "trial": "(n.) การทดลอง การพิจารณาคดี"
    }
  },
  {
    thai: "ทําให้พ่ายแพ้ (เอาชนะ)",
    answers: ["defeat", "beat"],
    details: {
      "defeat": "(v.) ทําให้พ่ายแพ้",
      "beat": "(v.) เอาชนะ"
    }
  },
  {
    thai: "ทําให้กระจายไป",
    answers: ["scatter", "diffuse", "disperse"],
    details: {
      "scatter": "(v.) กระจาย",
      "diffuse": "(v.) แพร่กระจาย",
      "disperse": "(v.) กระจาย"
    }
  },
  {
    thai: "โดยเปรียบเทียบกับสิ่งอื่น",
    answers: ["relatively"],
    details: {
      "relatively": "(adv.) โดยเปรียบเทียบกับสิ่งอื่น"
    }
  },
  {
    thai: "ทํานาย พยากรณ์",
    answers: ["forecast"],
    details: {
      "forecast": "(v.) ทํานาย พยากรณ์"
    }
  },
  {
    thai: "ที่ติดต่อกันเป็นเวลานาน เรื้อรัง",
    answers: ["chronic"],
    details: {
      "chronic": "(adj.) ที่ติดต่อกันเป็นเวลานาน เรื้อรัง"
    }
  },
  {
    thai: "โรค",
    answers: ["disease"],
    details: {
      "disease": "(n.) โรค"
    }
  },
  {
    thai: "ร่วมสมัย",
    answers: ["contemporary"],
    details: {
      "contemporary": "(adj.) ร่วมสมัย"
    }
  },
  {
    thai: "ขอบเขต จํากัด กักขัง",
    answers: ["confine"],
    details: {
      "confine": "(v.) จํากัด กักขัง"
    }
  },
  {
    thai: "ซึ่งกันและกัน",
    answers: ["mutual"],
    details: {
      "mutual": "(adj.) ซึ่งกันและกัน"
    }
  },
  {
    thai: "ได้มาจาก กําเนิดมาจาก",
    answers: ["derive"],
    details: {
      "derive": "(v.) ได้มาจาก กําเนิดมาจาก"
    }
  },
  {
    thai: "ขยันหมั่นเพียร",
    answers: ["diligent"],
    details: {
      "diligent": "(adj.) ขยันหมั่นเพียร"
    }
  },
  {
    thai: "ความเจ็บป่วย",
    answers: ["illness", "affliction", "ailment"],
    details: {
      "illness": "(n.) ความเจ็บป่วย",
      "affliction": "(n.) ความทุกข์ทรมาน",
      "ailment": "(n.) ความเจ็บป่วย"
    }
  },
  {
    thai: "โดยทาง ผ่านทาง",
    answers: ["via"],
    details: {
      "via": "(prep.) โดยทาง ผ่านทาง"
    }
  },
  {
    thai: "น่าประหลาดใจ น่าอัศจรรย์",
    answers: ["amazing", "astonishing", "astounding", "sensational"],
    details: {
      "amazing": "(adj.) น่าประหลาดใจ",
      "astonishing": "(adj.) น่าประหลาดใจ",
      "astounding": "(adj.) น่าประหลาดใจ",
      "sensational": "(adj.) น่าตื่นเต้น"
    }
  },
  {
    thai: "พรรณนา",
    answers: ["depict"],
    details: {
      "depict": "(v.) พรรณนา"
    }
  },
  {
    thai: "ลักษณะ มีส่วนร่วม มีบทบาท",
    answers: ["feature"],
    details: {
      "feature": "(n., v.) ลักษณะ มีส่วนร่วม มีบทบาท"
    }
  },
  {
    thai: "แข่งขัน",
    answers: ["compete"],
    details: {
      "compete": "(v.) แข่งขัน"
    }
  },
  {
    thai: "ที่ผิดปกติ",
    answers: ["abnormal", "irregular"],
    details: {
      "abnormal": "(adj.) ที่ผิดปกติ",
      "irregular": "(adj.) ไม่ปกติ"
    }
  },
  {
    thai: "แปรปรวน",
    answers: ["volatile"],
    details: {
      "volatile": "(adj.) แปรปรวน"
    }
  },
  {
    thai: "ประสานงาน จัดการ",
    answers: ["coordinate"],
    details: {
      "coordinate": "(v.) ประสานงาน จัดการ"
    }
  },
  {
    thai: "น่าตื่นตาตื่นใจ น่าประทับใจ",
    answers: ["spectacular"],
    details: {
      "spectacular": "(adj.) น่าตื่นตาตื่นใจ น่าประทับใจ"
    }
  },
  {
    thai: "อาศัยอยู่",
    answers: ["inhabit"],
    details: {
      "inhabit": "(v.) อาศัยอยู่"
    }
  },
  {
    thai: "ซึ่งมองไม่เห็น",
    answers: ["invisible"],
    details: {
      "invisible": "(adj.) ซึ่งมองไม่เห็น"
    }
  },
  {
    thai: "ความเหนื่อยล้า",
    answers: ["fatigue"],
    details: {
      "fatigue": "(n.) ความเหนื่อยล้า"
    }
  },
    // DAY 26
  {
    thai: "มองข้าม",
    answers: ["overlook"],
    details: {
      "overlook": "(v.) มองข้าม"
    }
  },
  {
    thai: "เจ็บปวดมาก ทรมาน",
    answers: ["excruciating", "agonizing", "tormenting"],
    details: {
      "excruciating": "(adj.) เจ็บปวดมาก",
      "agonizing": "(adj.) ทรมาน",
      "tormenting": "(adj.) ทรมาน"
    }
  },
  {
    thai: "การรณรงค์ การหาเสียง การจัดงาน/กิจกรรม",
    answers: ["campaign"],
    details: {
      "campaign": "(n.) การรณรงค์ การหาเสียง การจัดงาน/กิจกรรม"
    }
  },
  {
    thai: "ที่เป็นโดยกําเนิด โดยธรรมชาติ",
    answers: ["innate", "congenital"],
    details: {
      "innate": "(adj.) โดยกําเนิด",
      "congenital": "(adj.) โดยกําเนิด"
    }
  },
  {
    thai: "ถอนออก",
    answers: ["withdraw"],
    details: {
      "withdraw": "(v.) ถอนออก"
    }
  },
  {
    thai: "การระเบิด",
    answers: ["explosion"],
    details: {
      "explosion": "(n.) การระเบิด"
    }
  },
  {
    thai: "ใช้ในทางที่ผิด",
    answers: ["abuse"],
    details: {
      "abuse": "(v.) ใช้ในทางที่ผิด"
    }
  },
  {
    thai: "งุ่มง่าม เก้งก้าง",
    answers: ["awkward"],
    details: {
      "awkward": "(adj.) งุ่มง่าม เก้งก้าง"
    }
  },
  {
    thai: "อาการของโรค",
    answers: ["symptom"],
    details: {
      "symptom": "(n.) อาการของโรค"
    }
  },
  {
    thai: "ในกรณีที่",
    answers: ["in case"],
    details: {
      "in case": "(conj.) ในกรณีที่"
    }
  },
  {
    thai: "รวมทั้งหมด",
    answers: ["inclusive"],
    details: {
      "inclusive": "(adj.) รวมทั้งหมด"
    }
  },
  {
    thai: "รายได้ ยอดขาย ภาษี",
    answers: ["revenue"],
    details: {
      "revenue": "(n.) รายได้ ยอดขาย ภาษี"
    }
  },
  {
    thai: "ก่อกวน ล่วงละเมิด",
    answers: ["harass"],
    details: {
      "harass": "(v.) ก่อกวน ล่วงละเมิด"
    }
  },
  {
    thai: "ที่เคลื่อนที่ได้",
    answers: ["mobile"],
    details: {
      "mobile": "(adj.) ที่เคลื่อนที่ได้"
    }
  },
  {
    thai: "ดําเนินการ จัดการ ประหารชีวิต",
    answers: ["execute"],
    details: {
      "execute": "(v.) ดําเนินการ จัดการ ประหารชีวิต"
    }
  },
  {
    thai: "สูตร วิธีทํา",
    answers: ["formula"],
    details: {
      "formula": "(n.) สูตร วิธีทํา"
    }
  },
  {
    thai: "จริงใจ ซื่อสัตย์",
    answers: ["sincere"],
    details: {
      "sincere": "(adj.) จริงใจ ซื่อสัตย์"
    }
  },
  {
    thai: "การทําลาย",
    answers: ["destruction", "demolition"],
    details: {
      "destruction": "(n.) การทําลาย",
      "demolition": "(n.) การทําลาย"
    }
  },
  {
    thai: "ช่วงเวลา ระยะเวลา",
    answers: ["period", "session"],
    details: {
      "period": "(n.) ช่วงเวลา",
      "session": "(n.) ระยะเวลา"
    }
  },
  {
    thai: "ที่ต่อเนื่องตามลําดับ",
    answers: ["consecutive"],
    details: {
      "consecutive": "(adj.) ที่ต่อเนื่องตามลําดับ"
    }
  },
  {
    thai: "โดยเฉพาะ เพียงหนึ่งเท่านั้น",
    answers: ["solely"],
    details: {
      "solely": "(adv.) โดยเฉพาะ เพียงหนึ่งเท่านั้น"
    }
  },
  {
    thai: "ฝังลงไป",
    answers: ["embed"],
    details: {
      "embed": "(v.) ฝังลงไป"
    }
  },
  {
    thai: "น่ารังเกียจ น่าขยะแขยง",
    answers: ["obnoxious"],
    details: {
      "obnoxious": "(adj.) น่ารังเกียจ น่าขยะแขยง"
    }
  },
  {
    thai: "ตาย",
    answers: ["perish"],
    details: {
      "perish": "(v.) ตาย"
    }
  },
  {
    thai: "มากมายนับไม่ถ้วน",
    answers: ["untold"],
    details: {
      "untold": "(adj.) มากมายนับไม่ถ้วน"
    }
  },
  {
    thai: "อย่างรวดเร็ว",
    answers: ["rapidly", "swiftly"],
    details: {
      "rapidly": "(adv.) อย่างรวดเร็ว",
      "swiftly": "(adv.) อย่างรวดเร็ว"
    }
  },
  {
    thai: "ผู้สมัคร",
    answers: ["candidate"],
    details: {
      "candidate": "(n.) ผู้สมัคร"
    }
  },
  {
    thai: "ราวกับว่า",
    answers: ["as though", "as if"],
    details: {
      "as though": "(conj.) ราวกับว่า",
      "as if": "(conj.) ราวกับว่า"
    }
  },
  {
    thai: "เป็นเศษ เป็นชิ้น",
    answers: ["fragment"],
    details: {
      "fragment": "(n.) เป็นเศษ เป็นชิ้น"
    }
  },
  {
    thai: "กีดขวาง ขวางทาง",
    answers: ["obstruct"],
    details: {
      "obstruct": "(v.) กีดขวาง ขวางทาง"
    }
  },

  // DAY 27
  {
    thai: "ปลูกฝัง",
    answers: ["instill"],
    details: {
      "instill": "(v.) ปลูกฝัง"
    }
  },
  {
    thai: "สินทรัพย์",
    answers: ["asset"],
    details: {
      "asset": "(n.) สินทรัพย์"
    }
  },
  {
    thai: "เดินเตร่ เดินเรื่อยเปื่อย",
    answers: ["wander"],
    details: {
      "wander": "(v.) เดินเตร่ เดินเรื่อยเปื่อย"
    }
  },
  {
    thai: "เบี่ยงเบน หลงทาง",
    answers: ["deviate"],
    details: {
      "deviate": "(v.) เบี่ยงเบน หลงทาง"
    }
  },
  {
    thai: "ความหมายโดยนัย",
    answers: ["implications"],
    details: {
      "implications": "(n.) ความหมายโดยนัย"
    }
  },
  {
    thai: "ซื้อ",
    answers: ["purchase"],
    details: {
      "purchase": "(v.) ซื้อ"
    }
  },
  {
    thai: "หมกมุ่น",
    answers: ["obsess"],
    details: {
      "obsess": "(v.) หมกมุ่น"
    }
  },
  {
    thai: "คลุมเครือ ไม่ชัดเจน",
    answers: ["vague", "obscure", "ambiguous"],
    details: {
      "vague": "(adj.) คลุมเครือ",
      "obscure": "(adj.) ไม่ชัดเจน",
      "ambiguous": "(adj.) คลุมเครือ"
    }
  },
  {
    thai: "ยั่วยวน ล่อลวง",
    answers: ["tempt"],
    details: {
      "tempt": "(v.) ยั่วยวน ล่อลวง"
    }
  },
  {
    thai: "ทน อดทน",
    answers: ["bear"],
    details: {
      "bear": "(v.) ทน อดทน"
    }
  },
  {
    thai: "รักษาไว้ คงไว้",
    answers: ["preserve"],
    details: {
      "preserve": "(v.) รักษาไว้ คงไว้"
    }
  },
  {
    thai: "เป็นไปได้ ทำงานได้",
    answers: ["feasible"],
    details: {
      "feasible": "(adj.) เป็นไปได้ ทำงานได้"
    }
  },
  {
    thai: "เปราะบาง แตกง่าย",
    answers: ["fragile", "brittle"],
    details: {
      "fragile": "(adj.) เปราะบาง",
      "brittle": "(adj.) แตกง่าย"
    }
  },
  {
    thai: "ชนบท",
    answers: ["rural"],
    details: {
      "rural": "(adj.) ชนบท"
    }
  },
  {
    thai: "เสื่อมโทรม เน่าเปื่อย",
    answers: ["decay"],
    details: {
      "decay": "(v.) เสื่อมโทรม เน่าเปื่อย"
    }
  },
  {
    thai: "ดูแล ควบคุม",
    answers: ["oversee", "supervise"],
    details: {
      "oversee": "(v.) ดูแล",
      "supervise": "(v.) ควบคุม"
    }
  },
  {
    thai: "เงินทุน",
    answers: ["fund"],
    details: {
      "fund": "(n.) เงินทุน"
    }
  },
  {
    thai: "บุกรุก",
    answers: ["intrude"],
    details: {
      "intrude": "(v.) บุกรุก"
    }
  },
  {
    thai: "เปิดเผย",
    answers: ["unveil"],
    details: {
      "unveil": "(v.) เปิดเผย"
    }
  },
  {
    thai: "ให้คำปรึกษา",
    answers: ["counsel"],
    details: {
      "counsel": "(v.) ให้คำปรึกษา"
    }
  },
  {
    thai: "ลงทะเบียน",
    answers: ["enroll"],
    details: {
      "enroll": "(v.) ลงทะเบียน"
    }
  },
  {
    thai: "นักลงทุน",
    answers: ["investor"],
    details: {
      "investor": "(n.) นักลงทุน"
    }
  },
  {
    thai: "รวบรวม",
    answers: ["compile"],
    details: {
      "compile": "(v.) รวบรวม"
    }
  },
  {
    thai: "เจาะผ่าน",
    answers: ["penetrate"],
    details: {
      "penetrate": "(v.) เจาะผ่าน"
    }
  },
  {
    thai: "หมวดหมู่",
    answers: ["category"],
    details: {
      "category": "(n.) หมวดหมู่"
    }
  },
  {
    thai: "ขนานกัน",
    answers: ["parallel"],
    details: {
      "parallel": "(adj.) ขนานกัน"
    }
  },
  {
    thai: "การขนส่ง",
    answers: ["transportation"],
    details: {
      "transportation": "(n.) การขนส่ง"
    }
  },
  {
    thai: "อพยพ ออกไป",
    answers: ["evacuate"],
    details: {
      "evacuate": "(v.) อพยพ ออกไป"
    }
  },
  {
    thai: "แพร่หลาย",
    answers: ["widespread"],
    details: {
      "widespread": "(adj.) แพร่หลาย"
    }
  },
  {
    thai: "ต่อต้าน",
    answers: ["resist"],
    details: {
      "resist": "(v.) ต่อต้าน"
    }
  },

  // DAY 28
  {
    thai: "เข้ากันได้ ทํางานร่วมกันได้",
    answers: ["compatible"],
    details: {
      "compatible": "(adj.) เข้ากันได้ ทํางานร่วมกันได้"
    }
  },
  {
    thai: "หลักสูตร",
    answers: ["curriculum"],
    details: {
      "curriculum": "(n.) หลักสูตร"
    }
  },
  {
    thai: "มีนํ้าใจ เอื้อเฟื้อ",
    answers: ["gracious"],
    details: {
      "gracious": "(adj.) มีนํ้าใจ เอื้อเฟื้อ"
    }
  },
  {
    thai: "ภาพลวงตา",
    answers: ["illusion"],
    details: {
      "illusion": "(n.) ภาพลวงตา"
    }
  },
  {
    thai: "ลดเสียง ปฏิเสธ",
    answers: ["turn down"],
    details: {
      "turn down": "(phrasal v.) ลดเสียง ปฏิเสธ"
    }
  },
  {
    thai: "บ้า ขาดสติ",
    answers: ["insane"],
    details: {
      "insane": "(adj.) บ้า ขาดสติ"
    }
  },
  {
    thai: "ความซื่อสัตย์ มีคุณธรรม",
    answers: ["integrity"],
    details: {
      "integrity": "(n.) ความซื่อสัตย์ มีคุณธรรม"
    }
  },
  {
    thai: "การก่อการร้าย",
    answers: ["terrorism"],
    details: {
      "terrorism": "(n.) การก่อการร้าย"
    }
  },
  {
    thai: "คนรู้จัก ประสบการณ์",
    answers: ["acquaintance"],
    details: {
      "acquaintance": "(n.) คนรู้จัก ประสบการณ์"
    }
  },
  {
    thai: "ประณาม",
    answers: ["condemn"],
    details: {
      "condemn": "(v.) ประณาม"
    }
  },
  {
    thai: "การทําแท้ง การยกเลิก",
    answers: ["abortion"],
    details: {
      "abortion": "(n.) การทําแท้ง การยกเลิก"
    }
  },
  {
    thai: "ความเข้มข้น",
    answers: ["concentration"],
    details: {
      "concentration": "(n.) ความเข้มข้น"
    }
  },
  {
    thai: "การขายปลีก",
    answers: ["retail"],
    details: {
      "retail": "(n.) การขายปลีก"
    }
  },
  {
    thai: "ซึ่งเป็นความจริง",
    answers: ["factual"],
    details: {
      "factual": "(adj.) ซึ่งเป็นความจริง"
    }
  },
  {
    thai: "เพียงเท่านั้น",
    answers: ["merely"],
    details: {
      "merely": "(adv.) เพียงเท่านั้น"
    }
  },
  {
    thai: "แผนก ส่วน หน่วยงาน",
    answers: ["department", "division", "section"],
    details: {
      "department": "(n.) แผนก",
      "division": "(n.) ส่วน",
      "section": "(n.) หน่วยงาน"
    }
  },
  {
    thai: "เพื่อน",
    answers: ["companion", "company"],
    details: {
      "companion": "(n.) เพื่อน",
      "company": "(n.) เพื่อน"
    }
  },
  {
    thai: "เกี่ยวกับภูมิคุ้มกัน",
    answers: ["immune"],
    details: {
      "immune": "(adj.) เกี่ยวกับภูมิคุ้มกัน"
    }
  },
  {
    thai: "คิด พิจารณา",
    answers: ["contemplate"],
    details: {
      "contemplate": "(v.) คิด พิจารณา"
    }
  },
  {
    thai: "ความกังวล",
    answers: ["concern"],
    details: {
      "concern": "(n.) ความกังวล"
    }
  },
  {
    thai: "การบําบัดรักษา",
    answers: ["therapy"],
    details: {
      "therapy": "(n.) การบําบัดรักษา"
    }
  },
  {
    thai: "หมดหวัง สิ้นหวัง",
    answers: ["desperate"],
    details: {
      "desperate": "(adj.) หมดหวัง สิ้นหวัง"
    }
  },
  {
    thai: "กองรวมกัน สะสม",
    answers: ["pile up"],
    details: {
      "pile up": "(phrasal v.) กองรวมกัน สะสม"
    }
  },
  {
    thai: "ที่เป็นการแนะนํา ขั้นต้น",
    answers: ["introductory"],
    details: {
      "introductory": "(adj.) ที่เป็นการแนะนํา ขั้นต้น"
    }
  },
  {
    thai: "ศาล สนาม พระราชวัง",
    answers: ["court"],
    details: {
      "court": "(n.) ศาล สนาม พระราชวัง"
    }
  },
  {
    thai: "บรรจุ จํากัด",
    answers: ["contain"],
    details: {
      "contain": "(v.) บรรจุ จํากัด"
    }
  },
  {
    thai: "รวมกัน ชุมนุมกัน",
    answers: ["congregate"],
    details: {
      "congregate": "(v.) รวมกัน ชุมนุมกัน"
    }
  },
  {
    thai: "มีปฏิสัมพันธ์ต่อกัน ตอบโต้",
    answers: ["interact"],
    details: {
      "interact": "(v.) มีปฏิสัมพันธ์ต่อกัน ตอบโต้"
    }
  },
  {
    thai: "กังวลว่าคนอื่นจะตัดสินเกี่ยวกับตัวเอง",
    answers: ["self-conscious"],
    details: {
      "self-conscious": "(adj.) กังวลว่าคนอื่นจะตัดสินเกี่ยวกับตัวเอง"
    }
  },
  {
    thai: "เหยื่อ ผู้เคราะห์ร้าย",
    answers: ["victim", "prey"],
    details: {
      "victim": "(n.) เหยื่อ",
      "prey": "(n.) ผู้เคราะห์ร้าย"
    }
  },

  // DAY 29
  {
    thai: "ออกกฎหมาย",
    answers: ["enact"],
    details: {
      "enact": "(v.) ออกกฎหมาย"
    }
  },
  {
    thai: "ตลอดกาล ตลอดไป",
    answers: ["timeless"],
    details: {
      "timeless": "(adj.) ตลอดกาล ตลอดไป"
    }
  },
  {
    thai: "มรดก สืบทอด",
    answers: ["inherit"],
    details: {
      "inherit": "(v.) สืบทอด"
    }
  },
  {
    thai: "ยืดหยุ่น",
    answers: ["flexible"],
    details: {
      "flexible": "(adj.) ยืดหยุ่น"
    }
  },
  {
    thai: "เกี่ยวกับจิตใจ",
    answers: ["mental"],
    details: {
      "mental": "(adj.) เกี่ยวกับจิตใจ"
    }
  },
  {
    thai: "ใจกว้าง",
    answers: ["generous"],
    details: {
      "generous": "(adj.) ใจกว้าง"
    }
  },
  {
    thai: "หด เล็กลง",
    answers: ["shrink"],
    details: {
      "shrink": "(v.) หด เล็กลง"
    }
  },
  {
    thai: "พังทลาย ทรุดลง",
    answers: ["collapse"],
    details: {
      "collapse": "(v.) พังทลาย ทรุดลง"
    }
  },
  {
    thai: "โดดเด่น น่าสังเกต มีชื่อเสียง",
    answers: ["notable"],
    details: {
      "notable": "(adj.) โดดเด่น น่าสังเกต มีชื่อเสียง"
    }
  },
  {
    thai: "โดดเด่น สะดุดตา",
    answers: ["striking"],
    details: {
      "striking": "(adj.) โดดเด่น สะดุดตา"
    }
  },
  {
    thai: "เฉื่อยชา",
    answers: ["inert"],
    details: {
      "inert": "(adj.) เฉื่อยชา"
    }
  },
  {
    thai: "ซึ่งหลอกลวง",
    answers: ["devious"],
    details: {
      "devious": "(adj.) ซึ่งหลอกลวง"
    }
  },
  {
    thai: "ใบสั่งยา",
    answers: ["prescription"],
    details: {
      "prescription": "(n.) ใบสั่งยา"
    }
  },
  {
    thai: "เพื่อที่จะ",
    answers: ["in order to", "so as to"],
    details: {
      "in order to": "(phrase) เพื่อที่จะ",
      "so as to": "(phrase) เพื่อที่จะ"
    }
  },
  {
    thai: "แยกตัวออกมา",
    answers: ["seclude"],
    details: {
      "seclude": "(v.) แยกตัวออกมา"
    }
  },
  {
    thai: "ที่เป็นรอง",
    answers: ["secondary"],
    details: {
      "secondary": "(adj.) ที่เป็นรอง"
    }
  },
  {
    thai: "สกุลเงิน",
    answers: ["currency"],
    details: {
      "currency": "(n.) สกุลเงิน"
    }
  },
  {
    thai: "สะท้อน",
    answers: ["reflect"],
    details: {
      "reflect": "(v.) สะท้อน"
    }
  },
  {
    thai: "ปกปิด",
    answers: ["conceal"],
    details: {
      "conceal": "(v.) ปกปิด"
    }
  },
  {
    thai: "ทําให้สนใจ",
    answers: ["intrigue"],
    details: {
      "intrigue": "(v.) ทําให้สนใจ"
    }
  },
  {
    thai: "รุนแรง น่ากลัว ทรหด",
    answers: ["harsh"],
    details: {
      "harsh": "(adj.) รุนแรง น่ากลัว ทรหด"
    }
  },
  {
    thai: "เป็นกลาง ไม่ลำเอียง",
    answers: ["impartial", "neutral"],
    details: {
      "impartial": "(adj.) เป็นกลาง",
      "neutral": "(adj.) ไม่ลำเอียง"
    }
  },
  {
    thai: "ก้าวร้าว",
    answers: ["aggressive"],
    details: {
      "aggressive": "(adj.) ก้าวร้าว"
    }
  },
  {
    thai: "ด้นสด ไม่ได้เตรียมมาก่อน",
    answers: ["improvise"],
    details: {
      "improvise": "(v.) ด้นสด ไม่ได้เตรียมมาก่อน"
    }
  },
  {
    thai: "ความสงสาร",
    answers: ["pity"],
    details: {
      "pity": "(n.) ความสงสาร"
    }
  },
  {
    thai: "ชน ปะทะ",
    answers: ["collide"],
    details: {
      "collide": "(v.) ชน ปะทะ"
    }
  },
  {
    thai: "ทําให้เสียหาย ทําให้อ่อนแอ",
    answers: ["impair"],
    details: {
      "impair": "(v.) ทําให้เสียหาย ทําให้อ่อนแอ"
    }
  },
  {
    thai: "ทําให้บริสุทธิ์ กลั่น",
    answers: ["refine"],
    details: {
      "refine": "(v.) ทําให้บริสุทธิ์ กลั่น"
    }
  },
  {
    thai: "รักษาโรค",
    answers: ["cure"],
    details: {
      "cure": "(v.) รักษาโรค"
    }
  },
  {
    thai: "ทําให้หายใจไม่ออก",
    answers: ["suffocate"],
    details: {
      "suffocate": "(v.) ทําให้หายใจไม่ออก"
    }
  },

  // DAY 30
  {
    thai: "ตัวอย่างที่มีมาก่อน",
    answers: ["precedent"],
    details: {
      "precedent": "(n.) ตัวอย่างที่มีมาก่อน"
    }
  },
  {
    thai: "การปรากฏ",
    answers: ["presence"],
    details: {
      "presence": "(n.) การปรากฏ"
    }
  },
  {
    thai: "ที่พบได้บ่อยๆ ที่แพร่หลาย",
    answers: ["prevalent"],
    details: {
      "prevalent": "(adj.) ที่พบได้บ่อยๆ ที่แพร่หลาย"
    }
  },
  {
    thai: "วินิจฉัย",
    answers: ["diagnose"],
    details: {
      "diagnose": "(v.) วินิจฉัย"
    }
  },
  {
    thai: "มีมุกเบิก",
    answers: ["pioneer"],
    details: {
      "pioneer": "(n.) ผู้บุกเบิก"
    }
  },
  {
    thai: "ของใช้ สินค้า",
    answers: ["commodity"],
    details: {
      "commodity": "(n.) ของใช้ สินค้า"
    }
  },
  {
    thai: "คําชมเชย",
    answers: ["compliment"],
    details: {
      "compliment": "(n.) คําชมเชย"
    }
  },
  {
    thai: "ถูกกฎหมาย ถูกต้องมีเหตุผล",
    answers: ["legitimate"],
    details: {
      "legitimate": "(adj.) ถูกกฎหมาย ถูกต้องมีเหตุผล"
    }
  },
  {
    thai: "ดื้อรั้น",
    answers: ["stubborn"],
    details: {
      "stubborn": "(adj.) ดื้อรั้น"
    }
  },
  {
    thai: "ความชอบ",
    answers: ["fondness", "affection"],
    details: {
      "fondness": "(n.) ความชอบ",
      "affection": "(n.) ความรัก"
    }
  },
  {
    thai: "จัดหาให้ เสบียง",
    answers: ["supply"],
    details: {
      "supply": "(v.) จัดหาให้ เสบียง"
    }
  },
  {
    thai: "กล้าหาญ",
    answers: ["courageous"],
    details: {
      "courageous": "(adj.) กล้าหาญ"
    }
  },
  {
    thai: "เป็นความลับ",
    answers: ["confidential"],
    details: {
      "confidential": "(adj.) เป็นความลับ"
    }
  },
  {
    thai: "ผ่อนคลาย คลายออก",
    answers: ["unwind"],
    details: {
      "unwind": "(v.) ผ่อนคลาย คลายออก"
    }
  },
  {
    thai: "อยู่อาศัย",
    answers: ["reside"],
    details: {
      "reside": "(v.) อยู่อาศัย"
    }
  },
  {
    thai: "ความรู้สึกขอบคุณ",
    answers: ["gratitude"],
    details: {
      "gratitude": "(n.) ความรู้สึกขอบคุณ"
    }
  },
  {
    thai: "ทําลาย",
    answers: ["ruin"],
    details: {
      "ruin": "(v.) ทําลาย"
    }
  },
  {
    thai: "บริบท สภาพแวดล้อม เนื้อหา",
    answers: ["context"],
    details: {
      "context": "(n.) บริบท สภาพแวดล้อม เนื้อหา"
    }
  },
  {
    thai: "โชคชะตา",
    answers: ["destiny"],
    details: {
      "destiny": "(n.) โชคชะตา"
    }
  },
  {
    thai: "ทําให้จําเป็น",
    answers: ["necessitate"],
    details: {
      "necessitate": "(v.) ทําให้จําเป็น"
    }
  },
  {
    thai: "การติดเชื้อ",
    answers: ["infection"],
    details: {
      "infection": "(n.) การติดเชื้อ"
    }
  },
  {
    thai: "ความยินดี ความพอใจ",
    answers: ["pleasure"],
    details: {
      "pleasure": "(n.) ความยินดี ความพอใจ"
    }
  },
  {
    thai: "การตรวจตรา การสอดส่องดูแล",
    answers: ["surveillance"],
    details: {
      "surveillance": "(n.) การตรวจตรา การสอดส่องดูแล"
    }
  },
  {
    thai: "ใกล้ชิด ลึกซึ้ง",
    answers: ["intimate"],
    details: {
      "intimate": "(adj.) ใกล้ชิด ลึกซึ้ง"
    }
  },
  {
    thai: "แท้จริง",
    answers: ["authentic"],
    details: {
      "authentic": "(adj.) แท้จริง"
    }
  },
  {
    thai: "ฟุ่มเฟือย",
    answers: ["extravagant"],
    details: {
      "extravagant": "(adj.) ฟุ่มเฟือย"
    }
  },
  {
    thai: "ท้าทาย ต่อต้าน",
    answers: ["defy", "challenge"],
    details: {
      "defy": "(v.) ท้าทาย",
      "challenge": "(v.) ต่อต้าน"
    }
  },
  {
    thai: "ดึงดูด ทําให้สนใจ",
    answers: ["appeal"],
    details: {
      "appeal": "(v.) ดึงดูด ทําให้สนใจ"
    }
  },
  {
    thai: "สัญญา ข้อตกลง",
    answers: ["contract"],
    details: {
      "contract": "(n.) สัญญา ข้อตกลง"
    }
  },
  {
    thai: "ใกล้จะเกิดขึ้น",
    answers: ["imminent"],
    details: {
      "imminent": "(adj.) ใกล้จะเกิดขึ้น"
    }
  },

  // DAY 31
  {
    thai: "ความจุ ความสามารถ",
    answers: ["capacity"],
    details: {
      "capacity": "(n.) ความจุ ความสามารถ"
    }
  },
  {
    thai: "โศกนาฏกรรม",
    answers: ["tragedy"],
    details: {
      "tragedy": "(n.) โศกนาฏกรรม"
    }
  },
  {
    thai: "มิฉะนั้น",
    answers: ["otherwise", "or else", "if not"],
    details: {
      "otherwise": "(adv.) มิฉะนั้น",
      "or else": "(conj.) มิฉะนั้น",
      "if not": "(conj.) มิฉะนั้น"
    }
  },
  {
    thai: "สินค้า ผลิตภัณฑ์",
    answers: ["merchandise"],
    details: {
      "merchandise": "(n.) สินค้า ผลิตภัณฑ์"
    }
  },
  {
    thai: "อ่อนแอเปราะบาง มีความเสี่ยงต่อบางสิ่ง",
    answers: ["vulnerable"],
    details: {
      "vulnerable": "(adj.) อ่อนแอเปราะบาง มีความเสี่ยงต่อบางสิ่ง"
    }
  },
  {
    thai: "น่าเบื่อหน่าย",
    answers: ["tedious"],
    details: {
      "tedious": "(adj.) น่าเบื่อหน่าย"
    }
  },
  {
    thai: "เสียใจ เสียดาย",
    answers: ["regret"],
    details: {
      "regret": "(v.) เสียใจ เสียดาย"
    }
  },
  {
    thai: "สกปรก",
    answers: ["filthy"],
    details: {
      "filthy": "(adj.) สกปรก"
    }
  },
  {
    thai: "วิธีการ ทาง",
    answers: ["means"],
    details: {
      "means": "(n.) วิธีการ ทาง"
    }
  },
  {
    thai: "การหักออก ลบออก การอนุมาน",
    answers: ["deduction"],
    details: {
      "deduction": "(n.) การหักออก ลบออก การอนุมาน"
    }
  },
  {
    thai: "ทําให้หลงใหล",
    answers: ["enchant"],
    details: {
      "enchant": "(v.) ทําให้หลงใหล"
    }
  },
  {
    thai: "การแสดงความเสียใจ",
    answers: ["condolences"],
    details: {
      "condolences": "(n.) การแสดงความเสียใจ"
    }
  },
  {
    thai: "ประธาน",
    answers: ["chairperson"],
    details: {
      "chairperson": "(n.) ประธาน"
    }
  },
  {
    thai: "เพาะปลูก ปลูกฝน พัฒนาให้ดีขึ้น",
    answers: ["cultivate"],
    details: {
      "cultivate": "(v.) เพาะปลูก ปลูกฝน พัฒนาให้ดีขึ้น"
    }
  },
  {
    thai: "การติดตั้ง",
    answers: ["installation"],
    details: {
      "installation": "(n.) การติดตั้ง"
    }
  },
  {
    thai: "การแก้ไข ปฏิรูป",
    answers: ["reform"],
    details: {
      "reform": "(n.) การแก้ไข ปฏิรูป"
    }
  },
  {
    thai: "ยอมจํานน",
    answers: ["succumb"],
    details: {
      "succumb": "(v.) ยอมจํานน"
    }
  },
  {
    thai: "อ้อม ๆ",
    answers: ["indirect"],
    details: {
      "indirect": "(adj.) อ้อม ๆ"
    }
  },
  {
    thai: "คาดไม่ถึง นึกไม่ถึง",
    answers: ["unforeseen"],
    details: {
      "unforeseen": "(adj.) คาดไม่ถึง นึกไม่ถึง"
    }
  },
  {
    thai: "ความเป็นไปได้ (ในอนาคต)",
    answers: ["contingency"],
    details: {
      "contingency": "(n.) ความเป็นไปได้ (ในอนาคต)"
    }
  },
  {
    thai: "ทําใหม่ ต่ออายุ",
    answers: ["renew"],
    details: {
      "renew": "(v.) ทําใหม่ ต่ออายุ"
    }
  },
  {
    thai: "ดีดออก ทําให้พ้นออก",
    answers: ["eject"],
    details: {
      "eject": "(v.) ดีดออก ทําให้พ้นออก"
    }
  },
  {
    thai: "ความโลภ",
    answers: ["greed"],
    details: {
      "greed": "(n.) ความโลภ"
    }
  },
  {
    thai: "หมดอายุ",
    answers: ["expire"],
    details: {
      "expire": "(v.) หมดอายุ"
    }
  },
  {
    thai: "การหยุด การสิ้นสุด",
    answers: ["cessation"],
    details: {
      "cessation": "(n.) การหยุด การสิ้นสุด"
    }
  },
  {
    thai: "ทําให้แหลมคม ปรับปรุงแก้ไข",
    answers: ["sharpen"],
    details: {
      "sharpen": "(v.) ทําให้แหลมคม ปรับปรุงแก้ไข"
    }
  },
  {
    thai: "สลับ เปลี่ยน",
    answers: ["switch"],
    details: {
      "switch": "(v.) สลับ เปลี่ยน"
    }
  },
  {
    thai: "หลากหลาย",
    answers: ["miscellaneous"],
    details: {
      "miscellaneous": "(adj.) หลากหลาย"
    }
  },
  {
    thai: "เวลาว่าง เกี่ยวกับเวลาว่าง",
    answers: ["leisure"],
    details: {
      "leisure": "(n., adj.) เวลาว่าง เกี่ยวกับเวลาว่าง"
    }
  },
  {
    thai: "พยายามอย่างหนัก",
    answers: ["strive"],
    details: {
      "strive": "(v.) พยายามอย่างหนัก"
    }
  },

  // DAY 32
  {
    thai: "ไม่เหมาะสมกัน คู่ผิด",
    answers: ["mismatch"],
    details: {
      "mismatch": "(n.) ไม่เหมาะสมกัน คู่ผิด"
    }
  },
  {
    thai: "ล้อมรอบ",
    answers: ["surround"],
    details: {
      "surround": "(v.) ล้อมรอบ"
    }
  },
  {
    thai: "ทําให้สิ้นสุด ยกเลิก",
    answers: ["terminate"],
    details: {
      "terminate": "(v.) ทําให้สิ้นสุด ยกเลิก"
    }
  },
  {
    thai: "กําหนดใช้ บังคับใช้",
    answers: ["impose"],
    details: {
      "impose": "(v.) กําหนดใช้ บังคับใช้"
    }
  },
  {
    thai: "เศษซาก",
    answers: ["debris"],
    details: {
      "debris": "(n.) เศษซาก"
    }
  },
  {
    thai: "ไม่เป็นอันตราย",
    answers: ["harmless"],
    details: {
      "harmless": "(adj.) ไม่เป็นอันตราย"
    }
  },
  {
    thai: "บรรเทา",
    answers: ["soothe"],
    details: {
      "soothe": "(v.) บรรเทา"
    }
  },
  {
    thai: "หักออก/ลบออก",
    answers: ["subtract"],
    details: {
      "subtract": "(v.) หักออก/ลบออก"
    }
  },
  {
    thai: "เอาชนะด้วยสติปัญญาที่เหนือกว่า",
    answers: ["outwit"],
    details: {
      "outwit": "(v.) เอาชนะด้วยสติปัญญาที่เหนือกว่า"
    }
  },
  {
    thai: "สูญพันธุ์",
    answers: ["extinct"],
    details: {
      "extinct": "(adj.) สูญพันธุ์"
    }
  },
  {
    thai: "เพิ่ม เสริม อาหารเสริม",
    answers: ["supplement"],
    details: {
      "supplement": "(n.) เพิ่ม เสริม อาหารเสริม"
    }
  },
  {
    thai: "สมมติ",
    answers: ["suppose"],
    details: {
      "suppose": "(v.) สมมติ"
    }
  },
  {
    thai: "สอบสวน",
    answers: ["interrogate"],
    details: {
      "interrogate": "(v.) สอบสวน"
    }
  },
  {
    thai: "ที่ไม่อาจโต้แย้งได้",
    answers: ["indisputable"],
    details: {
      "indisputable": "(adj.) ที่ไม่อาจโต้แย้งได้"
    }
  },
  {
    thai: "ให้เหตุผลว่าถูกต้อง",
    answers: ["justify"],
    details: {
      "justify": "(v.) ให้เหตุผลว่าถูกต้อง"
    }
  },
  {
    thai: "ฟื้นตัว คืนสภาพ",
    answers: ["recover"],
    details: {
      "recover": "(v.) ฟื้นตัว คืนสภาพ"
    }
  },
  {
    thai: "สสาร สาระ",
    answers: ["substance"],
    details: {
      "substance": "(n.) สสาร สาระ"
    }
  },
  {
    thai: "หนาแน่น",
    answers: ["dense"],
    details: {
      "dense": "(adj.) หนาแน่น"
    }
  },
  {
    thai: "เปลี่ยนแปลงได้ ตัวแปร",
    answers: ["variable"],
    details: {
      "variable": "(adj.) เปลี่ยนแปลงได้ ตัวแปร"
    }
  },
  {
    thai: "โง่เขลา",
    answers: ["foolish"],
    details: {
      "foolish": "(adj.) โง่เขลา"
    }
  },
  {
    thai: "การอักเสบ",
    answers: ["inflammation"],
    details: {
      "inflammation": "(n.) การอักเสบ"
    }
  },
  {
    thai: "ความอดอยาก การอดอาหาร",
    answers: ["starvation", "famine", "undernourishment"],
    details: {
      "starvation": "(n.) ความอดอยาก",
      "famine": "(n.) การอดอาหาร",
      "undernourishment": "(n.) การขาดสารอาหาร"
    }
  },
  {
    thai: "การไว้อาลัย",
    answers: ["mourning"],
    details: {
      "mourning": "(n.) การไว้อาลัย"
    }
  },
  {
    thai: "การปล่อยออกมา",
    answers: ["emission"],
    details: {
      "emission": "(n.) การปล่อยออกมา"
    }
  },
  {
    thai: "ไถ่ถอน ฟื้นสภาพ",
    answers: ["redeem"],
    details: {
      "redeem": "(v.) ไถ่ถอน ฟื้นสภาพ"
    }
  },
  {
    thai: "แทนที่",
    answers: ["displace"],
    details: {
      "displace": "(v.) แทนที่"
    }
  },
  {
    thai: "ปรารถนา อยากไปให้ถึง",
    answers: ["aspire"],
    details: {
      "aspire": "(v.) ปรารถนา อยากไปให้ถึง"
    }
  },
  {
    thai: "การกระทำผิดกฎหมาย ความรู้สึกขุ่นเคือง",
    answers: ["offence"],
    details: {
      "offence": "(n.) การกระทำผิดกฎหมาย ความรู้สึกขุ่นเคือง"
    }
  },
  {
    thai: "สง่างาม สวยงาม",
    answers: ["elegant"],
    details: {
      "elegant": "(adj.) สง่างาม สวยงาม"
    }
  },
  {
    thai: "ลดคุณค่า",
    answers: ["degrade"],
    details: {
      "degrade": "(v.) ลดคุณค่า"
    }
  },

  // DAY 33
  {
    thai: "เป็นมิตร",
    answers: ["amicable"],
    details: {
      "amicable": "(adj.) เป็นมิตร"
    }
  },
  {
    thai: "ตรวจสอบอย่างละเอียด",
    answers: ["scrutinize"],
    details: {
      "scrutinize": "(v.) ตรวจสอบอย่างละเอียด"
    }
  },
  {
    thai: "ติดตาม",
    answers: ["pursue"],
    details: {
      "pursue": "(v.) ติดตาม"
    }
  },
  {
    thai: "เอกสาร บันทึก พยานหลักฐาน",
    answers: ["document"],
    details: {
      "document": "(n.) เอกสาร บันทึก พยานหลักฐาน"
    }
  },
  {
    thai: "โหดร้าย ร้ายแรง ต่ำช้า",
    answers: ["vicious"],
    details: {
      "vicious": "(adj.) โหดร้าย ร้ายแรง ต่ำช้า"
    }
  },
  {
    thai: "ซึ่งมีประสบการณ์มาก(ทางโลก) ซึ่งรอบรู้มาก(ทางโลก)",
    answers: ["sophisticated"],
    details: {
      "sophisticated": "(adj.) ซึ่งมีประสบการณ์มาก(ทางโลก) ซึ่งรอบรู้มาก(ทางโลก)"
    }
  },
  {
    thai: "ซึ่งมีสติปัญญา ผู้รอบรู้",
    answers: ["intellectual"],
    details: {
      "intellectual": "(adj.) ซึ่งมีสติปัญญา ผู้รอบรู้"
    }
  },
  {
    thai: "การคว่ำบาตร การลงโทษ การอนุมัติ",
    answers: ["sanction"],
    details: {
      "sanction": "(n.) การคว่ำบาตร การลงโทษ การอนุมัติ"
    }
  },
  {
    thai: "บังคับใช้",
    answers: ["enforce"],
    details: {
      "enforce": "(v.) บังคับใช้"
    }
  },
  {
    thai: "รักษาไว้",
    answers: ["sustain"],
    details: {
      "sustain": "(v.) รักษาไว้"
    }
  },
  {
    thai: "การลอกเลียนแบบ",
    answers: ["imitation"],
    details: {
      "imitation": "(n.) การลอกเลียนแบบ"
    }
  },
  {
    thai: "ร่าเริง",
    answers: ["cheerful", "jovial"],
    details: {
      "cheerful": "(adj.) ร่าเริง",
      "jovial": "(adj.) ร่าเริง"
    }
  },
  {
    thai: "มากมายจนนับไม่ถ้วน",
    answers: ["incalculable"],
    details: {
      "incalculable": "(adj.) มากมายจนนับไม่ถ้วน"
    }
  },
  {
    thai: "ประเมินค่าไม่ได้ มีค่ามาก",
    answers: ["priceless"],
    details: {
      "priceless": "(adj.) ประเมินค่าไม่ได้ มีค่ามาก"
    }
  },
  {
    thai: "ทําให้ง่ายขึ้น",
    answers: ["simplify"],
    details: {
      "simplify": "(v.) ทําให้ง่ายขึ้น"
    }
  },
  {
    thai: "ใช้งานง่าย",
    answers: ["user-friendly"],
    details: {
      "user-friendly": "(adj.) ใช้งานง่าย"
    }
  },
  {
    thai: "ให้ความเห็น สังเกต",
    answers: ["remark"],
    details: {
      "remark": "(v.) ให้ความเห็น สังเกต"
    }
  },
  {
    thai: "คูณ",
    answers: ["multiply"],
    details: {
      "multiply": "(v.) คูณ"
    }
  },
  {
    thai: "การเสื่อมสภาพ",
    answers: ["degeneration"],
    details: {
      "degeneration": "(n.) การเสื่อมสภาพ"
    }
  },
  {
    thai: "ตามใจ ให้ทําในสิ่งที่ชอบ",
    answers: ["indulge"],
    details: {
      "indulge": "(v.) ตามใจ ให้ทําในสิ่งที่ชอบ"
    }
  },
  {
    thai: "เรียกใช้ (สิทธิ, กฎหมาย)",
    answers: ["invoke"],
    details: {
      "invoke": "(v.) เรียกใช้ (สิทธิ, กฎหมาย)"
    }
  },
  {
    thai: "ที่อยู่อาศัย",
    answers: ["habitat"],
    details: {
      "habitat": "(n.) ที่อยู่อาศัย"
    }
  },
  {
    thai: "คน/สิ่งที่มีตําแหน่งหรือหน้าที่คล้ายกัน (ใช้ในการเปรียบเทียบ)",
    answers: ["counterpart"],
    details: {
      "counterpart": "(n.) คน/สิ่งที่มีตําแหน่งหรือหน้าที่คล้ายกัน (ใช้ในการเปรียบเทียบ)"
    }
  },
  {
    thai: "กดขี่",
    answers: ["oppress"],
    details: {
      "oppress": "(v.) กดขี่"
    }
  },
  {
    thai: "สถาปัตยกรรม",
    answers: ["architecture"],
    details: {
      "architecture": "(n.) สถาปัตยกรรม"
    }
  },
  {
    thai: "ตัวเอก",
    answers: ["protagonist"],
    details: {
      "protagonist": "(n.) ตัวเอก"
    }
  },
  {
    thai: "ตัวร้าย",
    answers: ["antagonist"],
    details: {
      "antagonist": "(n.) ตัวร้าย"
    }
  },
  {
    thai: "อนุรักษ์นิยม",
    answers: ["conservative"],
    details: {
      "conservative": "(adj.) อนุรักษ์นิยม"
    }
  },
  {
    thai: "ซึ่งมีเกียรติ เป็นที่เคารพ มีชื่อเสียง",
    answers: ["prestigious"],
    details: {
      "prestigious": "(adj.) ซึ่งมีเกียรติ เป็นที่เคารพ มีชื่อเสียง"
    }
  },
  {
    thai: "สิ่งกระตุ้น แรงจูงใจ",
    answers: ["incentive"],
    details: {
      "incentive": "(n.) สิ่งกระตุ้น แรงจูงใจ"
    }
  },

  // DAY 34
  {
    thai: "ปรับเปลี่ยนให้นักทับ ปฏิบัติตาม",
    answers: ["conform"],
    details: {
      "conform": "(v.) ปรับเปลี่ยนให้นักทับ ปฏิบัติตาม"
    }
  },
  {
    thai: "ลําดับ",
    answers: ["sequence"],
    details: {
      "sequence": "(n.) ลําดับ"
    }
  },
  {
    thai: "ทนทาน สารทาน",
    answers: ["withstand"],
    details: {
      "withstand": "(v.) ทนทาน สารทาน"
    }
  },
  {
    thai: "ร่องรอย ตามรอย",
    answers: ["trace"],
    details: {
      "trace": "(v.) ร่องรอย ตามรอย"
    }
  },
  {
    thai: "นํ้าท่วม",
    answers: ["flood"],
    details: {
      "flood": "(n.) นํ้าท่วม"
    }
  },
  {
    thai: "ความแห้งแล้ง",
    answers: ["drought"],
    details: {
      "drought": "(n.) ความแห้งแล้ง"
    }
  },
  {
    thai: "ชอบมาก รัก",
    answers: ["adore"],
    details: {
      "adore": "(v.) ชอบมาก รัก"
    }
  },
  {
    thai: "คู่สมรส",
    answers: ["spouse"],
    details: {
      "spouse": "(n.) คู่สมรส"
    }
  },
  {
    thai: "สิ่งสืบทอดจากคนรุ่นก่อน มรดก",
    answers: ["legacy"],
    details: {
      "legacy": "(n.) สิ่งสืบทอดจากคนรุ่นก่อน มรดก"
    }
  },
  {
    thai: "การประกันภัย",
    answers: ["insurance"],
    details: {
      "insurance": "(n.) การประกันภัย"
    }
  },
  {
    thai: "ยับยั้ง ควบคุม",
    answers: ["restrain"],
    details: {
      "restrain": "(v.) ยับยั้ง ควบคุม"
    }
  },
  {
    thai: "หมุนรอบ",
    answers: ["revolve"],
    details: {
      "revolve": "(v.) หมุนรอบ"
    }
  },
  {
    thai: "ในทํานองเดียวกัน",
    answers: ["similarly", "likewise"],
    details: {
      "similarly": "(adv.) ในทํานองเดียวกัน",
      "likewise": "(adv.) ในทํานองเดียวกัน"
    }
  },
  {
    thai: "ใช้/ทําให้ลดลง (ทรัพยากร)",
    answers: ["deplete"],
    details: {
      "deplete": "(v.) ใช้/ทําให้ลดลง (ทรัพยากร)"
    }
  },
  {
    thai: "มีเมตตา ใจบุญ",
    answers: ["benevolent"],
    details: {
      "benevolent": "(adj.) มีเมตตา ใจบุญ"
    }
  },
  {
    thai: "หยุดนิ่ง",
    answers: ["stagnate"],
    details: {
      "stagnate": "(v.) หยุดนิ่ง"
    }
  },
  {
    thai: "แสดง นิทรรศการ",
    answers: ["exhibit"],
    details: {
      "exhibit": "(v.) แสดง นิทรรศการ"
    }
  },
  {
    thai: "ว่างเปล่า",
    answers: ["empty", "vacant"],
    details: {
      "empty": "(adj.) ว่างเปล่า",
      "vacant": "(adj.) ว่างเปล่า"
    }
  },
  {
    thai: "สกัด ถอนออก",
    answers: ["extract"],
    details: {
      "extract": "(v.) สกัด ถอนออก"
    }
  },
  {
    thai: "ที่ต้านทานไม่ได้",
    answers: ["irresistible"],
    details: {
      "irresistible": "(adj.) ที่ต้านทานไม่ได้"
    }
  },
  {
    thai: "รุนแรง (สังคม, การเมือง)",
    answers: ["radical"],
    details: {
      "radical": "(adj.) รุนแรง (สังคม, การเมือง)"
    }
  },
  {
    thai: "แม้ว่า",
    answers: ["even if"],
    details: {
      "even if": "(conj.) แม้ว่า"
    }
  },
  {
    thai: "นามแฝง นามปากกา",
    answers: ["pseudonym"],
    details: {
      "pseudonym": "(n.) นามแฝง นามปากกา"
    }
  },
  {
    thai: "นิรนาม",
    answers: ["anonymous"],
    details: {
      "anonymous": "(adj.) นิรนาม"
    }
  },
  {
    thai: "ให้ความบันเทิง",
    answers: ["entertain"],
    details: {
      "entertain": "(v.) ให้ความบันเทิง"
    }
  },
  {
    thai: "สภาพความเป็นอยู่ที่ดี",
    answers: ["well-being", "welfare"],
    details: {
      "well-being": "(n.) สภาพความเป็นอยู่ที่ดี",
      "welfare": "(n.) สวัสดิการ"
    }
  },
  {
    thai: "อ่านตรวจ มองดูรอบๆ",
    answers: ["browse"],
    details: {
      "browse": "(v.) อ่านตรวจ มองดูรอบๆ"
    }
  },
  {
    thai: "การนํา ความประพฤติ",
    answers: ["conduct"],
    details: {
      "conduct": "(n.) การนํา ความประพฤติ"
    }
  },
  {
    thai: "รัฐสภา",
    answers: ["congress"],
    details: {
      "congress": "(n.) รัฐสภา"
    }
  },
  {
    thai: "แปลกประหลาด",
    answers: ["peculiar"],
    details: {
      "peculiar": "(adj.) แปลกประหลาด"
    }
  },

  // DAY 35
  {
    thai: "กบฏ",
    answers: ["rebel"],
    details: {
      "rebel": "(n.) กบฏ"
    }
  },
  {
    thai: "ปณิธาน การแก้ปัญหา",
    answers: ["resolution"],
    details: {
      "resolution": "(n.) ปณิธาน การแก้ปัญหา"
    }
  },
  {
    thai: "โครงสร้าง สิ่งก่อสร้าง",
    answers: ["structure"],
    details: {
      "structure": "(n.) โครงสร้าง สิ่งก่อสร้าง"
    }
  },
  {
    thai: "แก้ไขปัญหา",
    answers: ["address (problem)"],
    details: {
      "address": "(v.) แก้ไขปัญหา"
    }
  },
  {
    thai: "คุณลักษณะ",
    answers: ["characteristic", "attribute"],
    details: {
      "characteristic": "(n.) คุณลักษณะ",
      "attribute": "(n.) คุณลักษณะ"
    }
  },
  {
    thai: "สัญลักษณ์",
    answers: ["symbol"],
    details: {
      "symbol": "(n.) สัญลักษณ์"
    }
  },
  {
    thai: "สรุป ใจความสรุป",
    answers: ["conclusion", "summary", "synopsis"],
    details: {
      "conclusion": "(n.) สรุป",
      "summary": "(n.) ใจความสรุป",
      "synopsis": "(n.) เรื่องย่อ"
    }
  },
  {
    thai: "มั่นคง ไม่เปลี่ยนแปลง",
    answers: ["stable"],
    details: {
      "stable": "(adj.) มั่นคง ไม่เปลี่ยนแปลง"
    }
  },
  {
    thai: "เปลี่ยน เคลื่อนย้าย",
    answers: ["shift"],
    details: {
      "shift": "(v.) เปลี่ยน เคลื่อนย้าย"
    }
  },
  {
    thai: "ขอบเขต",
    answers: ["scope"],
    details: {
      "scope": "(n.) ขอบเขต"
    }
  },
  {
    thai: "กลับกัน กลับด้าน",
    answers: ["reverse"],
    details: {
      "reverse": "(adj.) กลับกัน กลับด้าน"
    }
  },
  {
    thai: "เบื้องต้น ชั้นต้น",
    answers: ["preliminary"],
    details: {
      "preliminary": "(adj.) เบื้องต้น ชั้นต้น"
    }
  },
  {
    thai: "แบบอย่าง ตัวอย่าง",
    answers: ["example", "paradigm"],
    details: {
      "example": "(n.) ตัวอย่าง",
      "paradigm": "(n.) แบบอย่าง"
    }
  },
  {
    thai: "ปรากฏการณ์",
    answers: ["phenomenon"],
    details: {
      "phenomenon": "(n.) ปรากฏการณ์"
    }
  },
  {
    thai: "ทับซ้อนกัน",
    answers: ["overlap"],
    details: {
      "overlap": "(v.) ทับซ้อนกัน"
    }
  },
  {
    thai: "สิ่งที่นําเข้า ที่ใส่เข้าไป",
    answers: ["input"],
    details: {
      "input": "(n.) สิ่งที่นําเข้า ที่ใส่เข้าไป"
    }
  },
  {
    thai: "ผลลัพธ์",
    answers: ["output"],
    details: {
      "output": "(n.) ผลลัพธ์"
    }
  },
  {
    thai: "ชดเชย หักล้าง",
    answers: ["offset"],
    details: {
      "offset": "(v.) ชดเชย หักล้าง"
    }
  },
  {
    thai: "ความคิด ความเชื่อ",
    answers: ["notion"],
    details: {
      "notion": "(n.) ความคิด ความเชื่อ"
    }
  },
  {
    thai: "บรรทัดฐาน",
    answers: ["norm"],
    details: {
      "norm": "(n.) บรรทัดฐาน"
    }
  },
  {
    thai: "กลไก",
    answers: ["mechanism"],
    details: {
      "mechanism": "(n.) กลไก"
    }
  },
  {
    thai: "ขอบ",
    answers: ["margin"],
    details: {
      "margin": "(n.) ขอบ"
    }
  },
  {
    thai: "แนวปฏิบัติ",
    answers: ["guidelines"],
    details: {
      "guidelines": "(n.) แนวปฏิบัติ"
    }
  },
  {
    thai: "อสังหาริมทรัพย์",
    answers: ["estate"],
    details: {
      "estate": "(n.) อสังหาริมทรัพย์"
    }
  },
  {
    thai: "เกณฑ์",
    answers: ["criteria"],
    details: {
      "criteria": "(n.) เกณฑ์"
    }
  },
  {
    thai: "แก่นกลาง หลัก",
    answers: ["core"],
    details: {
      "core": "(n.) แก่นกลาง หลัก"
    }
  },
  {
    thai: "ในนามของ ตัวแทน",
    answers: ["behalf"],
    details: {
      "behalf": "(n.) ในนามของ ตัวแทน"
    }
  }

];