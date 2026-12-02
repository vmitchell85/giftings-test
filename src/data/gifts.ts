export interface Gift {
  key: string
  name: string
  scripture: string
  description: string
  /** Kids version only: the adult gift name shown under the kid-friendly name. */
  realName?: string
  /** Kids version only. */
  emoji?: string
  /** Kids version only: one simple way to use the gift. */
  tryThis?: string
}

export const GIFTS: Gift[] = [
  { key: 'a', name: 'Administration', scripture: '1 Cor 12:28', description: "The spiritual capability to understand what makes an organization function, and the special ability to plan and execute procedures that increase the church's organizational effectiveness. Distinctives: understands practical steps to realize objectives, committed to effectiveness/efficiency, brings order to chaos." },
  { key: 'b', name: 'Apostleship', scripture: '1 Cor 12:28; Eph 4:11', description: 'The spiritual capability to start churches and oversee their development. Distinctives: like modern missionaries, heart to preach gospel cross-culturally, desires to start new churches.' },
  { key: 'c', name: 'Craftsmanship', scripture: 'Exodus 31', description: 'The spiritual capability to enhance ministry through the creative construction of necessary tools for ministry. Distinctives: hands-on person — builder, architect, designer; expressed in carpentry, metalworking, etc.' },
  { key: 'd', name: 'Creative Communication', scripture: '', description: "The spiritual capability to communicate God's truth through a variety of art forms. Distinctives: very creative, visual thinker, communicates truth in unique ways; areas include programming, sound, lighting, video, drama, music." },
  { key: 'e', name: 'Discernment', scripture: '1 Cor 12:10', description: 'The spiritual capability to distinguish between truth and error, and to identify deception in character and in relationships. Distinctives: recognizes potential problems, imbalance in teachings, demonic activity, misuse of scripture.' },
  { key: 'f', name: 'Encouragement', scripture: 'Romans 12:8', description: 'The spiritual capability to reassure, strengthen, and affirm those who are discouraged or wavering in their faith. Distinctives: urges others to apply truth, gets alongside wavering people, very positive, results-oriented, expressive.' },
  { key: 'g', name: 'Evangelism', scripture: 'Eph 4:11', description: 'The spiritual capability to effectively communicate the message of Christ to non-Christians so they can respond in faith and move toward discipleship. Distinctives: strong desire to turn conversations to spiritual matters, instinctive ability to do so.' },
  { key: 'h', name: 'Faith', scripture: '1 Cor 12:9', description: "The spiritual capability to trust God's will and act on it with unwavering belief in His ability. Distinctives: strong prayer life, constant awareness of the supernatural, certain God will bring to pass what He promises." },
  { key: 'i', name: 'Giving', scripture: 'Romans 12:8', description: 'The spiritual capability to contribute money and material resources to the work of the Lord with cheerfulness and liberality. Distinctives: ability to give well beyond normal levels, God has blessed with financial ability.' },
  { key: 'j', name: 'Helps', scripture: '1 Cor 12:9', description: "The spiritual capability to support others in the body of Christ by freeing them for ministry. Distinctives: avenue of God's power for practical support, enjoys working behind the scenes, often sees God's power through personal prayer." },
  { key: 'k', name: 'Hospitality', scripture: '1 Peter 4:9', description: 'The spiritual capability to personally care for people by providing fellowship, food, or shelter. Distinctives: caring warm atmosphere for others, ability to connect with people, more pre-occupied with comfort of others than image of home.' },
  { key: 'l', name: 'Intercession', scripture: '', description: 'The special ability to pray for extended periods of time on a regular basis and see frequent and specific answers. Distinctives: feel compelled to earnestly pray, daily awareness of spiritual battles, convinced God moves in response to prayer.' },
  { key: 'm', name: 'Knowledge', scripture: '1 Cor 12:8', description: 'The divine empowerment to accumulate and analyze information effectively. Distinctives: enjoys studying, research, digging for nuggets of truth, assesses and accumulates information/facts/data, great helper for teachers.' },
  { key: 'n', name: 'Leadership', scripture: 'Romans 12:8', description: 'The spiritual capability to instill vision, to motivate, and to direct people to accomplish the work of the ministry. Distinctives: "goal setter," senses the direction God wants to move the body, motivates people, communicates the potential seen in others.' },
  { key: 'o', name: 'Mercy', scripture: 'Romans 12:8', description: 'The spiritual capability to minister cheerfully and appropriately to people who are suffering. Distinctives: enjoys serving alongside hurting people, strong desire to remove pain while remaining strong in own faith.' },
  { key: 'p', name: 'Prophecy', scripture: 'Romans 12:6; 1 Cor 12:10', description: "The spiritual capability to proclaim God's truth with power and clarity in a timely and culturally sensitive fashion for correction, repentance, or edification. Distinctives: amazing ability to understand biblical truth, apply it to cultural events, expose cultural deception." },
  { key: 'q', name: 'Shepherding', scripture: 'Eph 4:11', description: 'The spiritual capability to guide, care for, and nurture individuals or groups in the body of Christ as they grow in faith. Distinctives: provides oversight, naturally nurtures and gives direction, willing to provide long-term care, builds discipleship relationships.' },
  { key: 'r', name: 'Teaching', scripture: 'Romans 12:7; 1 Cor 12:28', description: 'The spiritual capability to understand, clearly explain, and apply the Word of God to the lives of listeners. Distinctives: real thirst for knowledge, insatiable desire to share, develops ability to fashion message in learner-oriented manner.' },
  { key: 's', name: 'Wisdom', scripture: '1 Cor 12:8', description: 'The spiritual capability to apply spiritual knowledge effectively. Distinctives: enjoys skillfully applying biblical knowledge to life situations, seems to have more common sense than average.' },
]
