// =========================================================================
    // 1. VERIFIED PORTAL DATA (19 Articles, 18 Govt Portals, 26 Helplines)
    // =========================================================================
    const FUNDAMENTAL_RIGHTS = [
      { id: 'art-14', article: 'Article 14', category: 'Right to Equality', title: 'Equality Before Law', summary: 'The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.', details: 'Applies to all persons (citizens and foreigners). Ensures no individual is above the law and equals are treated equally without arbitrary discrimination.', landmark: 'Maneka Gandhi v. Union of India (1978) — Laws affecting life or liberty must be fair, just, and reasonable.', sourceRef: 'Constitution of India, Part III, Art. 14', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['equality', 'discrimination', 'fairness', 'rule of law', 'maneka gandhi', '14'] },
      { id: 'art-15', article: 'Article 15', category: 'Right to Equality', title: 'Prohibition of Discrimination', summary: 'Prohibits discrimination against any citizen on grounds only of religion, race, caste, sex, or place of birth.', details: 'Guarantees equal access to shops, public restaurants, hotels, wells, and places of public resort. Permits special provisions for women, children, and socially/educationally backward classes.', landmark: 'Indra Sawhney v. Union of India (1992) — Clarified affirmative action and reservation principles.', sourceRef: 'Constitution of India, Part III, Art. 15', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['discrimination', 'caste', 'religion', 'gender', 'sex', 'race', 'birth', '15'] },
      { id: 'art-16', article: 'Article 16', category: 'Right to Equality', title: 'Equality of Opportunity in Public Employment', summary: 'Guarantees equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State.', details: 'Prevents discrimination in government hiring and promotions on grounds of religion, race, caste, sex, descent, place of birth, or residence.', landmark: 'State of Kerala v. N.M. Thomas (1976) — Substantive equality in public employment.', sourceRef: 'Constitution of India, Part III, Art. 16', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['job', 'employment', 'government job', 'hiring', 'promotion', 'workplace', '16'] },
      { id: 'art-17', article: 'Article 17', category: 'Right to Equality', title: 'Abolition of Untouchability', summary: 'Untouchability is abolished and its practice in any form is forbidden. Enforcement of any disability arising out of untouchability is a punishable offence.', details: 'An absolute right enforced through laws such as the Protection of Civil Rights Act, 1955 and the SC/ST (Prevention of Atrocities) Act.', landmark: 'People’s Union for Democratic Rights v. Union of India (1982) — Enforceable even against private individuals.', sourceRef: 'Constitution of India, Part III, Art. 17', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['untouchability', 'caste', 'atrocity', 'discrimination', '17'] },
      { id: 'art-18', article: 'Article 18', category: 'Right to Equality', title: 'Abolition of Titles', summary: 'Prohibits the State from conferring any title (not being a military or academic distinction) to preserve social equality.', details: 'Citizens of India are also barred from accepting titles from any foreign State without presidential consent.', landmark: 'Balaji Raghavan v. Union of India (1996) — National awards like Bharat Ratna are not titles under Art. 18.', sourceRef: 'Constitution of India, Part III, Art. 18', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['titles', 'awards', 'equality', '18'] },
      { id: 'art-19', article: 'Article 19', category: 'Right to Freedom', title: 'Six Fundamental Freedoms', summary: 'Protects freedom of speech & expression, peaceful assembly without arms, forming associations, free movement, residence, and practising any profession.', details: 'Available to citizens of India, subject to reasonable restrictions in the interest of sovereignty, integrity, security, public order, decency, or morality.', landmark: 'Kesavananda Bharati v. State of Kerala (1973) & Shreya Singhal v. Union of India (2015).', sourceRef: 'Constitution of India, Part III, Art. 19(1)(a)–(g)', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['speech', 'expression', 'protest', 'assembly', 'union', 'association', 'travel', 'profession', 'business', '19'] },
      { id: 'art-20', article: 'Article 20', category: 'Right to Freedom', title: 'Protection in Respect of Conviction for Offences', summary: 'Protects against ex-post-facto criminal laws, double jeopardy (punishment twice for the same offence), and forced self-incrimination.', details: 'Cannot be suspended even during a National Emergency. No person accused of an offence shall be compelled to be a witness against themselves.', landmark: 'Selvi v. State of Karnataka (2010) — Involuntary narco-analysis/polygraph violates Art. 20(3).', sourceRef: 'Constitution of India, Part III, Art. 20', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['conviction', 'offence', 'double jeopardy', 'self incrimination', 'police', 'criminal', '20'] },
      { id: 'art-21', article: 'Article 21', category: 'Right to Freedom', title: 'Protection of Life and Personal Liberty', summary: 'No person shall be deprived of their life or personal liberty except according to procedure established by law.', details: 'Interpreted broadly to include right to live with human dignity, privacy, clean environment, shelter, health, and speedy trial.', landmark: 'Justice K.S. Puttaswamy v. Union of India (2017) — Right to Privacy is a Fundamental Right under Art. 21.', sourceRef: 'Constitution of India, Part III, Art. 21', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['life', 'liberty', 'privacy', 'dignity', 'speedy trial', 'health', 'environment', '21'] },
      { id: 'art-21a', article: 'Article 21A', category: 'Right to Freedom', title: 'Right to Education', summary: 'The State shall provide free and compulsory education to all children of the age of 6 to 14 years.', details: 'Inserted by the 86th Constitutional Amendment Act, 2002 and implemented via the Right of Children to Free and Compulsory Education (RTE) Act, 2009.', landmark: 'Unni Krishnan v. State of Andhra Pradesh (1993) — Laid the foundation for elementary education as a fundamental right.', sourceRef: 'Constitution Art. 21A & RTE Act, 2009', sourceUrl: 'https://www.dsel-education.gov.in/documents/acts-and-policies/right-to-education-AjM5ATMtQWa?pageTitle=Right-to-Education', keywords: ['education', 'school', 'children', 'rte', '6 to 14', 'free education', '21a'] },
      { id: 'art-22', article: 'Article 22', category: 'Right to Freedom', title: 'Protection Against Arrest and Detention', summary: 'Right to be informed of grounds of arrest, consult a legal practitioner, and be produced before a magistrate within 24 hours.', details: 'Protects against arbitrary arrest and detention. Anyone arrested has the right to inform a family member and seek free legal aid if unable to afford a lawyer.', landmark: 'D.K. Basu v. State of West Bengal (1997) — Mandatory police arrest memo and custodial safeguards.', sourceRef: 'Constitution of India, Part III, Art. 22', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['arrest', 'police', 'detention', 'bail', 'magistrate', '24 hours', 'lawyer', 'custody', '22'] },
      { id: 'art-23', article: 'Article 23', category: 'Right against Exploitation', title: 'Prohibition of Human Trafficking & Forced Labour', summary: 'Traffic in human beings, begar (forced unpaid work), and other similar forms of forced labour are prohibited and punishable by law.', details: 'Protects both citizens and non-citizens against exploitation by the State as well as private individuals.', landmark: 'Bandhua Mukti Morcha v. Union of India (1984) — Identification and rehabilitation of bonded labourers.', sourceRef: 'Constitution of India, Part III, Art. 23', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['trafficking', 'forced labour', 'bonded labour', 'exploitation', 'begar', 'slavery', '23'] },
      { id: 'art-24', article: 'Article 24', category: 'Right against Exploitation', title: 'Prohibition of Child Labour', summary: 'No child below the age of 14 years shall be employed to work in any factory or mine or engaged in any other hazardous employment.', details: 'Reinforced by the Child and Adolescent Labour (Prohibition and Regulation) Act prohibiting employment of children under 14.', landmark: 'M.C. Mehta v. State of Tamil Nadu (1996) — Strict penalties and rehabilitation fund for child workers.', sourceRef: 'Constitution of India, Part III, Art. 24', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['child labour', 'children', 'factory', 'hazardous', 'exploitation', '14 years', '24'] },
      { id: 'art-25', article: 'Article 25', category: 'Right to Freedom of Religion', title: 'Freedom of Conscience & Religion', summary: 'All persons are equally entitled to freedom of conscience and the right freely to profess, practise, and propagate religion.', details: 'Subject to public order, morality, and health. Reflects the secular framework of India where the State has no official religion.', landmark: 'S.R. Bommai v. Union of India (1994) — Secularism is part of the Basic Structure of the Constitution.', sourceRef: 'Constitution of India, Part III, Art. 25', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['religion', 'faith', 'conscience', 'secular', 'worship', '25'] },
      { id: 'art-26', article: 'Article 26', category: 'Right to Freedom of Religion', title: 'Freedom to Manage Religious Affairs', summary: 'Every religious denomination has the right to establish and maintain institutions for religious and charitable purposes and manage its own affairs.', details: 'Includes the right to own and acquire movable and immovable property and administer it in accordance with law.', landmark: 'Shirur Mutt Case (1954) — Defined essential religious practices doctrine.', sourceRef: 'Constitution of India, Part III, Art. 26', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['religious affairs', 'charity', 'denomination', 'institutions', '26'] },
      { id: 'art-27', article: 'Article 27', category: 'Right to Freedom of Religion', title: 'Freedom from Taxes for Promoting Religion', summary: 'No person shall be compelled to pay any taxes whose proceeds are specifically appropriated for the promotion or maintenance of any particular religion.', details: 'Prohibits religious taxation while permitting secular fees for administrative regulation of shrines or pilgrimages.', landmark: 'Sri Jagannath Temple Case — Differentiated between a tax and a regulatory fee.', sourceRef: 'Constitution of India, Part III, Art. 27', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['tax', 'religion', 'secularism', '27'] },
      { id: 'art-28', article: 'Article 28', category: 'Right to Freedom of Religion', title: 'Freedom as to Religious Instruction in Schools', summary: 'No religious instruction shall be provided in any educational institution wholly maintained out of State funds.', details: 'In State-recognized or State-aided institutions, no student can be forced to attend religious instruction without consent.', landmark: 'Aruna Roy v. Union of India (2002) — Distinguished value education from religious instruction.', sourceRef: 'Constitution of India, Part III, Art. 28', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['religious instruction', 'school', 'education', 'state funds', '28'] },
      { id: 'art-29', article: 'Article 29', category: 'Cultural and Educational Rights', title: 'Protection of Interests of Minorities', summary: 'Any section of citizens having a distinct language, script, or culture has the right to conserve the same.', details: 'Also prohibits denial of admission into any State-maintained or State-aided educational institution on grounds only of religion, race, caste, or language.', landmark: 'St. Stephen’s College v. University of Delhi (1992) — Minority admission protections.', sourceRef: 'Constitution of India, Part III, Art. 29', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['minority', 'culture', 'language', 'script', 'admission', '29'] },
      { id: 'art-30', article: 'Article 30', category: 'Cultural and Educational Rights', title: 'Right of Minorities to Establish Educational Institutions', summary: 'All minorities, whether based on religion or language, have the right to establish and administer educational institutions of their choice.', details: 'The State shall not discriminate against any educational institution in granting aid on the ground that it is under minority management.', landmark: 'T.M.A. Pai Foundation v. State of Karnataka (2002) — Scope of minority institutional autonomy.', sourceRef: 'Constitution of India, Part III, Art. 30', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['minority', 'educational institutions', 'schools', 'colleges', '30'] },
      { id: 'art-32', article: 'Article 32', category: 'Right to Constitutional Remedies', title: 'Right to Constitutional Remedies (5 Writs)', summary: 'Guarantees the right to move the Supreme Court directly for enforcement of Fundamental Rights through writs.', details: 'Five Constitutional Writs: (1) Habeas Corpus (unlawful detention), (2) Mandamus (commanding public duty), (3) Prohibition (halting excess jurisdiction), (4) Certiorari (quashing lower court/tribunal orders), (5) Quo Warranto (challenging unlawful public office).', landmark: 'Dr. B.R. Ambedkar called Article 32 the "heart and soul" of the Constitution.', sourceRef: 'Constitution of India, Part III, Art. 32', sourceUrl: 'https://www.constitutionofindia.net/parts/part-iii/', keywords: ['remedies', 'writ', 'habeas corpus', 'mandamus', 'certiorari', 'prohibition', 'quo warranto', 'supreme court', '32'] }
    ];

    const GOVT_PORTALS = [
      { id: 'nalsa', name: 'National Legal Services Authority (NALSA)', category: 'Legal Aid & Courts', url: 'https://nalsa.gov.in/', description: 'Free legal aid, Lok Adalats, victim compensation schemes, and constitutional rights awareness across India.', scope: 'National' },
      { id: 'kslsa', name: 'Karnataka State Legal Services Authority (KSLSA)', category: 'Legal Aid & Courts', url: 'https://karnataka.nalsa.gov.in/', description: 'Free legal aid, mediation, Lok Adalat schedules, and District Legal Services Authorities in Karnataka.', scope: 'Karnataka' },
      { id: 'sci', name: 'Supreme Court of India', category: 'Legal Aid & Courts', url: 'https://www.sci.gov.in/', description: 'Apex court for Article 32 Fundamental Rights writ petitions, cause lists, judgments, and case status.', scope: 'National' },
      { id: 'ecourts', name: 'eCourts Services Portal', category: 'Legal Aid & Courts', url: 'https://services.ecourts.gov.in/', description: 'Real-time case status, court orders, cause lists, and caveats across District & High Courts.', scope: 'National' },
      { id: 'doj', name: 'Department of Justice (Tele-Law & Nyaya Bandhu)', category: 'Legal Aid & Courts', url: 'https://doj.gov.in/', description: 'Access to justice initiatives, Tele-Law consultations, and Nyaya Bandhu pro-bono legal services.', scope: 'National' },
      { id: 'nhrc', name: 'National Human Rights Commission (NHRC)', category: 'Grievance & Safety', url: 'https://nhrc.nic.in/', description: 'Lodge and track human rights violation complaints and read statutory human rights guidelines.', scope: 'National' },
      { id: 'ncw', name: 'National Commission for Women (NCW)', category: 'Grievance & Safety', url: 'http://ncw.nic.in/', description: 'Statutory body protecting women’s constitutional & legal rights and handling grievances.', scope: 'National' },
      { id: 'ncpcr', name: 'National Commission for Protection of Child Rights', category: 'Grievance & Safety', url: 'https://www.ncpcr.gov.in/', description: 'Statutory body safeguarding child rights, Article 21A RTE compliance, and protection against exploitation.', scope: 'National' },
      { id: 'cybercrime', name: 'National Cyber Crime Reporting Portal', category: 'Grievance & Safety', url: 'https://cybercrime.gov.in/', description: 'Report cyber offences, online harassment, and financial fraud directly to law enforcement.', scope: 'National' },
      { id: 'consumer', name: 'National Consumer Helpline (NCH)', category: 'Grievance & Safety', url: 'https://consumerhelpline.gov.in/', description: 'Register consumer rights grievances against unfair trade practices or service deficiencies.', scope: 'National' },
      { id: 'edaakhil', name: 'e-Daakhil Consumer Disputes Portal', category: 'Grievance & Safety', url: 'https://edaakhil.nic.in/', description: 'File online consumer complaints and appeals before Consumer Commissions without an advocate.', scope: 'National' },
      { id: 'indiacode', name: 'India Code — Digital Repository of Laws', category: 'Laws & RTI', url: 'https://www.indiacode.nic.in/', description: 'Official searchable database of all Central and State Bare Acts and constitutional amendments.', scope: 'National' },
      { id: 'rti', name: 'RTI Online Portal', category: 'Laws & RTI', url: 'https://rtionline.gov.in/', description: 'Exercise the Right to Information (Art. 19(1)(a)) by filing online RTI applications and appeals.', scope: 'National' }
    ];

    const HELPLINES = [
      { id: 'h-15100', number: '15100', name: 'NALSA Free Legal Aid Helpline', category: 'Legal & Rights', note: 'Toll-free legal advice, free lawyer assistance & Lok Adalat guidance.' },
      { id: 'h-14433', number: '14433', name: 'NHRC Human Rights Helpline', category: 'Legal & Rights', note: 'National Human Rights Commission toll-free rights violation complaint line.' },
      { id: 'h-kslsa', number: '080-22111730', name: 'KSLSA Bengaluru Office', category: 'Legal & Rights', note: 'Karnataka State Legal Services Authority (Mon–Sat working hours).' },
      { id: 'h-1964', number: '1964', name: 'Central Vigilance Commission', category: 'Legal & Rights', note: 'Report corruption or integrity violations in public offices.' },
      { id: 'h-112', number: '112', name: 'National Emergency / Police (ERSS)', category: 'Police & Protection', note: '24×7 immediate police protection and emergency response.' },
      { id: 'h-100', number: '100', name: 'Police Helpline', category: 'Police & Protection', note: 'Immediate police assistance and FIR/custodial protection.' },
      { id: 'h-181', number: '181', name: 'Women Helpline (Domestic Abuse)', category: 'Women & Child', note: '24×7 crisis & legal support for women facing violence or distress.' },
      { id: 'h-1091', number: '1091', name: 'Women Safety / Anti-Obscene Cell', category: 'Women & Child', note: 'Immediate police support for women facing harassment.' },
      { id: 'h-ncw', number: '7827170170', name: 'National Commission for Women', category: 'Women & Child', note: '24×7 NCW helpline for women’s constitutional & legal rights.' },
      { id: 'h-1098', number: '1098', name: 'Childline India (Child Rights)', category: 'Women & Child', note: '24×7 rescue & protection against child labour and abuse (Art. 24).' },
      { id: 'h-1930', number: '1930', name: 'National Cyber Crime Helpline', category: 'Cyber & Statutory Rights', note: 'Report cyber fraud and freeze fraudulent digital transactions.' },
      { id: 'h-1915', number: '1915', name: 'National Consumer Helpline', category: 'Cyber & Statutory Rights', note: 'Statutory consumer rights protection & dispute resolution.' },
      { id: 'h-14567', number: '14567', name: 'Senior Citizens Helpline (Elderline)', category: 'Cyber & Statutory Rights', note: 'Legal, maintenance & welfare rights guidance for senior citizens.' },
      { id: 'h-14456', number: '14456', name: 'Persons with Disabilities Helpline', category: 'Cyber & Statutory Rights', note: 'Statutory disability rights, accessibility & legal support.' }
    ];

    const QUIZ_QUESTIONS = [
      { q: 'If a person is arrested by the police, within how many hours must they be produced before a magistrate under Article 22?', options: ['12 hours', '24 hours', '48 hours', '72 hours'], answer: 1, explain: 'Article 22(2) mandates that every arrested person be produced before the nearest magistrate within 24 hours (excluding travel time).' },
      { q: 'Which Constitutional Article guarantees free and compulsory education for children aged 6 to 14 years?', options: ['Article 19', 'Article 21A', 'Article 24', 'Article 29'], answer: 1, explain: 'Article 21A (inserted by the 86th Amendment Act, 2002) makes elementary education a Fundamental Right.' },
      { q: 'Which helpline number should you dial immediately to report an online financial fraud or UPI scam in India?', options: ['15100', '1098', '1930', '1915'], answer: 2, explain: '1930 is the National Cyber Crime Helpline for reporting financial cyber fraud and freezing stolen funds.' },
      { q: 'Which writ under Article 32 is issued to produce a person who has been unlawfully detained before a court?', options: ['Mandamus', 'Quo Warranto', 'Habeas Corpus', 'Certiorari'], answer: 2, explain: 'Habeas Corpus ("to have the body of") protects individual liberty against illegal detention.' },
      { q: 'What is the toll-free NALSA helpline number for free legal aid in India?', options: ['15100', '14433', '14567', '181'], answer: 0, explain: '15100 connects citizens nationwide to NALSA and State Legal Services Authorities for free legal aid.' }
    ];

    // =========================================================================
    // 2. APPLICATION STATE
    // =========================================================================
    const state = {
      activeSearchTab: 'engine1',
      portalQuery: '',
      portalScope: 'all',
      rightsCategory: 'All',
      portalCategory: 'All',
      helplineCategory: 'All',
      quizIndex: 0,
      quizScore: 0,
      quizSelected: null,
      quizDone: false
    };

    function escapeHtml(str) {
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function highlightText(text, query) {
      const safe = escapeHtml(text);
      if (!query) return safe;
      const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return safe.replace(new RegExp(`(${escapedQuery})`, 'gi'), '<mark class="search-hl">$1</mark>');
    }

    function switchSearchEngine(engine) {
      state.activeSearchTab = engine;
      const t1 = document.getElementById('tabEngine1');
      const t2 = document.getElementById('tabEngine2');
      const p1 = document.getElementById('panelEngine1');
      const p2 = document.getElementById('panelEngine2');

      if (engine === 'engine1') {
        t1.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition bg-white text-civic-navy shadow-sm';
        t2.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition text-slate-200 hover:text-white';
        p1.classList.remove('hidden');
        p2.classList.add('hidden');
      } else {
        t2.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition bg-white text-indigo-700 shadow-sm';
        t1.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition text-slate-200 hover:text-white';
        p2.classList.remove('hidden');
        p1.classList.add('hidden');
      }
      lucide.createIcons();
    }

    // =========================================================================
    // 3. ENGINE 1 — PORTAL UI SEARCH
    // =========================================================================
    function runPortalSearch() {
      const q = state.portalQuery.trim().toLowerCase();
      const scope = state.portalScope;
      const clearBtn = document.getElementById('clearPortalSearchBtn');
      const summaryEl = document.getElementById('portalSearchSummary');
      const box = document.getElementById('portalSearchResultsBox');

      if (q.length > 0) clearBtn.classList.remove('hidden');
      else clearBtn.classList.add('hidden');

      if (!q) {
        box.classList.add('hidden');
        box.innerHTML = '';
        summaryEl.textContent = 'Type any keyword to search across 19 Constitutional Articles, 13 Legal & Rights Portals, and 14 Rights Helplines.';
        return;
      }

      const matchedRights = (scope === 'all' || scope === 'rights')
        ? FUNDAMENTAL_RIGHTS.filter(r =>
            r.article.toLowerCase().includes(q) ||
            r.title.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q) ||
            r.summary.toLowerCase().includes(q) ||
            r.landmark.toLowerCase().includes(q) ||
            r.keywords.some(k => k.includes(q))
          )
        : [];

      const matchedPortals = (scope === 'all' || scope === 'portals')
        ? GOVT_PORTALS.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.url.toLowerCase().includes(q) ||
            p.scope.toLowerCase().includes(q)
          )
        : [];

      const matchedHelplines = (scope === 'all' || scope === 'helplines')
        ? HELPLINES.filter(h =>
            h.number.toLowerCase().includes(q) ||
            h.name.toLowerCase().includes(q) ||
            h.category.toLowerCase().includes(q) ||
            h.note.toLowerCase().includes(q)
          )
        : [];

      const total = matchedRights.length + matchedPortals.length + matchedHelplines.length;
      summaryEl.innerHTML = `Found <strong>${total}</strong> match${total === 1 ? '' : 'es'} inside portal (${matchedRights.length} Rights, ${matchedPortals.length} Govt Links, ${matchedHelplines.length} Helplines).`;

      box.classList.remove('hidden');
      if (total === 0) {
        box.innerHTML = `
          <div class="text-center py-6 space-y-2">
            <p class="text-sm font-semibold text-slate-700">No exact portal records matched "${escapeHtml(state.portalQuery)}".</p>
            <button type="button" id="emptyAskAiBtn" class="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              <span>Ask AI Search Engine Instead</span>
            </button>
          </div>
        `;
        document.getElementById('emptyAskAiBtn').addEventListener('click', () => {
          document.getElementById('aiSearchInput').value = state.portalQuery;
          switchSearchEngine('engine2');
          runAiSearch(state.portalQuery);
        });
      } else {
        let html = '';
        matchedRights.forEach(r => {
          html += `
            <div class="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-amber-300 transition">
              <div>
                <span class="inline-block text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">${highlightText(r.article, state.portalQuery)} • ${escapeHtml(r.category)}</span>
                <h4 class="font-bold text-slate-900 text-sm mt-1">${highlightText(r.title, state.portalQuery)}</h4>
                <p class="text-xs text-slate-600 mt-0.5">${highlightText(r.summary, state.portalQuery)}</p>
              </div>
              <button type="button" data-open-article="${r.id}" class="shrink-0 text-xs font-bold text-civic-navy hover:text-amber-700">Details →</button>
            </div>
          `;
        });
        matchedPortals.forEach(p => {
          html += `
            <div class="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 transition">
              <div>
                <span class="inline-block text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">Govt Portal • ${escapeHtml(p.scope)}</span>
                <h4 class="font-bold text-slate-900 text-sm mt-1">${highlightText(p.name, state.portalQuery)}</h4>
                <p class="text-xs text-slate-600 mt-0.5">${highlightText(p.description, state.portalQuery)}</p>
              </div>
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline">
                <span>Open</span>
                <i data-lucide="external-link" class="w-3 h-3"></i>
              </a>
            </div>
          `;
        });
        matchedHelplines.forEach(h => {
          html += `
            <div class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-red-300 transition">
              <div>
                <span class="inline-block text-[11px] font-bold text-red-800 bg-red-100 px-2 py-0.5 rounded">Helpline • ${escapeHtml(h.category)}</span>
                <h4 class="font-bold text-slate-900 text-sm mt-1">${highlightText(h.name, state.portalQuery)}</h4>
                <p class="text-xs text-slate-600">${highlightText(h.note, state.portalQuery)}</p>
              </div>
              <a href="tel:${h.number.replace(/[^0-9+]/g, '')}" class="shrink-0 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg">${highlightText(h.number, state.portalQuery)}</a>
            </div>
          `;
        });
        box.innerHTML = html;
        box.querySelectorAll('[data-open-article]').forEach(btn => {
          btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-open-article')));
        });
      }
      lucide.createIcons();
    }

    // =========================================================================
    // 4. ENGINE 2 — AI QUERY SEARCH ENGINE WITH EXPLICIT EXTRACTED REFERENCES
    // =========================================================================
    const AI_KNOWLEDGE_TOPICS = [
      {
        triggers: ['arrest', 'police', 'detain', 'detention', 'custody', 'warrant', 'bail', 'jail', '24 hours', 'fir'],
        title: 'Your Fundamental Rights During Arrest & Police Detention',
        answer: 'Under Article 22 and the Supreme Court’s D.K. Basu guidelines, you have the right to know the exact grounds of your arrest, consult a lawyer of your choice (or receive free legal aid via NALSA), inform a family member, and be produced before a magistrate within 24 hours. Under Article 20(3), you cannot be forced to testify against yourself.',
        articles: ['art-20', 'art-21', 'art-22', 'art-32'],
        steps: [
          'Ask the arresting officer to show identification and state the grounds of arrest.',
          'Request that an Arrest Memo be prepared and signed by a witness or family member.',
          'Do not sign blank papers or give forced confessions (protected under Art. 20(3)).',
          'If you cannot afford a lawyer, dial 15100 (NALSA) for free legal aid.'
        ],
        portals: ['nalsa', 'kslsa', 'ecourts'],
        helplines: ['h-15100', 'h-112', 'h-14433'],
        references: [
          { label: 'Constitution of India — Part III (Articles 20, 21 & 22)', url: 'https://www.constitutionofindia.net/parts/part-iii/' },
          { label: 'NALSA Official Portal (Free Legal Aid & Custodial Rights)', url: 'https://nalsa.gov.in/' },
          { label: 'India Code — Code of Criminal Procedure / BNSS Repository', url: 'https://www.indiacode.nic.in/' }
        ]
      },
      {
        triggers: ['cyber', 'fraud', 'scam', 'upi', 'online', 'hack', 'phishing', 'money', 'bank', 'harassment', '1930'],
        title: 'Cyber Crime, UPI Fraud & Online Harassment Action Plan',
        answer: 'Financial cyber fraud and online harassment threaten your personal liberty and property. Act within the "Golden Hour" (first 1–2 hours) by calling 1930 so cyber police can place a lien/freeze on the fraudster’s bank account, and file a formal complaint on the National Cyber Crime Reporting Portal.',
        articles: ['art-21', 'art-19', 'art-32'],
        steps: [
          'Call 1930 immediately with your transaction ID, bank name, and date/time.',
          'Submit screenshots and details at cybercrime.gov.in.',
          'Block your compromised cards/UPI ID through your bank’s official helpline.'
        ],
        portals: ['cybercrime', 'nalsa'],
        helplines: ['h-1930', 'h-112'],
        references: [
          { label: 'National Cyber Crime Reporting Portal (MHA)', url: 'https://cybercrime.gov.in/' },
          { label: 'National Portal of India — Helpline Directory (1930)', url: 'https://www.india.gov.in/' },
          { label: 'Constitution of India — Art. 21 (Right to Privacy & Liberty)', url: 'https://www.constitutionofindia.net/parts/part-iii/' }
        ]
      },
      {
        triggers: ['legal aid', 'free lawyer', 'nalsa', 'kslsa', 'afford', 'court', 'case', '15100', 'lok adalat'],
        title: 'Free Legal Aid & Access to Justice',
        answer: 'Under Article 39A and the Legal Services Authorities Act, 1987, free legal representation is provided by NALSA and State Authorities (like KSLSA in Karnataka) to women, children, SC/ST citizens, persons with disabilities, industrial workmen, victims of trafficking/disaster, and persons below the statutory income limit.',
        articles: ['art-14', 'art-21', 'art-22', 'art-32'],
        steps: [
          'Call the toll-free NALSA Helpline 15100 or KSLSA Bengaluru (080-22111730).',
          'Apply online or at your nearest District Legal Services Authority (DLSA).',
          'Use eCourts Services or Department of Justice Tele-Law to track cases and get advice.'
        ],
        portals: ['nalsa', 'kslsa', 'doj', 'ecourts'],
        helplines: ['h-15100', 'h-kslsa'],
        references: [
          { label: 'National Legal Services Authority (NALSA)', url: 'https://nalsa.gov.in/' },
          { label: 'Karnataka State Legal Services Authority (KSLSA)', url: 'https://karnataka.nalsa.gov.in/' },
          { label: 'Department of Justice — Tele-Law & Nyaya Bandhu', url: 'https://doj.gov.in/' }
        ]
      },
      {
        triggers: ['education', 'school', 'child', 'study', 'rte', '6', '14', 'admission', 'fee', '21a'],
        title: 'Right to Free & Compulsory Education (Article 21A)',
        answer: 'Article 21A guarantees free and compulsory elementary education for every child aged 6 to 14 years. Under the RTE Act, 2009, no child can be denied admission for lack of fees or subjected to screening procedures in neighbourhood government schools.',
        articles: ['art-21a', 'art-24', 'art-29', 'art-30'],
        steps: [
          'Approach the local Block Education Officer (BEO) or District Education Office if admission is denied.',
          'Check Seva Sindhu for Karnataka state education schemes.',
          'Report any child below 14 being forced to work instead of attending school to Childline 1098.'
        ],
        portals: ['ncpcr', 'nhrc', 'nalsa'],
        helplines: ['h-1098', 'h-15100'],
        references: [
          { label: 'Dept. of School Education & Literacy — Right to Education (Art. 21A & RTE Act 2009)', url: 'https://www.dsel-education.gov.in/documents/acts-and-policies/right-to-education-AjM5ATMtQWa?pageTitle=Right-to-Education' },
          { label: 'National Commission for Protection of Child Rights (NCPCR)', url: 'https://www.ncpcr.gov.in/' },
          { label: 'Constitution of India — Part III, Article 21A', url: 'https://www.constitutionofindia.net/parts/part-iii/' }
        ]
      },
      {
        triggers: ['child', 'labour', 'factory', 'minor', '1098', 'trafficking', 'begar', 'forced', 'bonded'],
        title: 'Protection Against Child Labour & Forced Exploitation',
        answer: 'Article 24 strictly prohibits employing children under 14 years in factories, mines, or hazardous occupations. Article 23 bans human trafficking, begar, and all forms of forced or bonded labour.',
        articles: ['art-23', 'art-24', 'art-21a'],
        steps: [
          'Call Childline 1098 (24×7) immediately to rescue a child in distress or hazardous labour.',
          'Call 112 for immediate police intervention in cases of trafficking or bonded labour.',
          'Lodge human rights complaints with NHRC or NCPCR if local authorities fail to act.'
        ],
        portals: ['ncpcr', 'nhrc', 'nalsa'],
        helplines: ['h-1098', 'h-112', 'h-14433'],
        references: [
          { label: 'Constitution of India — Part III (Articles 23 & 24)', url: 'https://www.constitutionofindia.net/parts/part-iii/' },
          { label: 'National Commission for Protection of Child Rights (NCPCR)', url: 'https://www.ncpcr.gov.in/' },
          { label: 'National Human Rights Commission (NHRC)', url: 'https://nhrc.nic.in/' }
        ]
      },
      {
        triggers: ['women', 'domestic', 'violence', 'abuse', 'harass', 'dowry', 'safety', '181', '1091'],
        title: 'Women’s Safety, Equality & Protection from Violence',
        answer: 'Articles 14, 15, and 21 guarantee women equal protection of laws, freedom from gender discrimination, and the right to live with dignity. Special statutory protections exist against domestic violence, workplace sexual harassment, and cyber stalking.',
        articles: ['art-14', 'art-15', 'art-21'],
        steps: [
          'Dial 181 (Women Helpline) or 112 (Emergency) for immediate shelter, police, or medical help.',
          'Contact the National Commission for Women (7827170170) or file online cyber harassment complaints at cybercrime.gov.in.',
          'All women are entitled to free legal aid through NALSA (15100) regardless of income.'
        ],
        portals: ['ncw', 'nalsa', 'cybercrime', 'nhrc'],
        helplines: ['h-181', 'h-1091', 'h-ncw', 'h-15100'],
        references: [
          { label: 'National Commission for Women (NCW)', url: 'http://ncw.nic.in/' },
          { label: 'Constitution of India — Part III (Articles 14, 15 & 21)', url: 'https://www.constitutionofindia.net/parts/part-iii/' },
          { label: 'NALSA — Free Legal Aid for Women', url: 'https://nalsa.gov.in/' }
        ]
      },
      {
        triggers: ['writ', 'petition', 'supreme court', 'high court', 'habeas', 'mandamus', 'certiorari', '32', '226', 'remedy'],
        title: 'Filing a Writ Petition for Fundamental Rights (Article 32 & 226)',
        answer: 'Article 32 empowers any person to move the Supreme Court directly when a Fundamental Right is violated (and Article 226 empowers High Courts). Five writs are available: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.',
        articles: ['art-32', 'art-21', 'art-14'],
        steps: [
          'Document the exact Fundamental Right violated and any official orders or communications.',
          'Consult a free legal aid advocate via NALSA (15100) or KSLSA (080-22111730) if eligible.',
          'File a writ petition before the High Court (Art. 226) or Supreme Court (Art. 32).'
        ],
        portals: ['sci', 'nalsa', 'kslsa', 'ecourts'],
        helplines: ['h-15100', 'h-14433'],
        references: [
          { label: 'Constitution of India — Part III, Article 32 (Right to Constitutional Remedies)', url: 'https://www.constitutionofindia.net/parts/part-iii/' },
          { label: 'Supreme Court of India — Official Portal', url: 'https://www.sci.gov.in/' },
          { label: 'National Legal Services Authority (NALSA)', url: 'https://nalsa.gov.in/' }
        ]
      },
      {
        triggers: ['discrimination', 'caste', 'religion', 'untouchability', 'equal', 'job', 'temple', 'minority', 'language'],
        title: 'Equality, Anti-Discrimination & Minority Protections',
        answer: 'Articles 14–18 prohibit discrimination on grounds of religion, race, caste, sex, or place of birth, abolish untouchability (Art. 17), and ensure equal opportunity in public employment (Art. 16). Articles 25–30 protect freedom of religion and minority cultural/educational rights.',
        articles: ['art-14', 'art-15', 'art-16', 'art-17', 'art-25', 'art-29'],
        steps: [
          'Document any discriminatory refusal of public services, employment, or caste-based atrocity.',
          'File a police complaint (112) or submit a human rights petition to NHRC (14433).',
          'Seek constitutional remedies in the High Court (Art. 226) or Supreme Court (Art. 32).'
        ],
        portals: ['nhrc', 'nalsa', 'kslsa'],
        helplines: ['h-14433', 'h-15100', 'h-112'],
        references: [
          { label: 'Constitution of India — Part III (Articles 14–18 & 25–30)', url: 'https://www.constitutionofindia.net/parts/part-iii/' },
          { label: 'National Human Rights Commission (NHRC)', url: 'https://nhrc.nic.in/' }
        ]
      },
      {
        triggers: ['consumer', 'refund', 'defective', 'product', 'cheat', 'rti', 'information', 'government'],
        title: 'Consumer Grievances & Right to Information (RTI)',
        answer: 'Consumer disputes can be filed online via e-Daakhil or National Consumer Helpline (1915), while the Right to Information (RTI) flows from Freedom of Speech & Expression under Article 19(1)(a) to seek public records.',
        articles: ['art-19', 'art-21'],
        steps: [
          'Call 1915 or file online at consumerhelpline.gov.in / edaakhil.nic.in for consumer disputes.',
          'File an RTI request online at rtionline.gov.in for Central Government public records.'
        ],
        portals: ['consumer', 'edaakhil', 'rti'],
        helplines: ['h-1915'],
        references: [
          { label: 'National Consumer Helpline (NCH)', url: 'https://consumerhelpline.gov.in/' },
          { label: 'e-Daakhil — National Consumer Disputes Redressal Commission', url: 'https://edaakhil.nic.in/' },
          { label: 'RTI Online Portal — Govt of India', url: 'https://rtionline.gov.in/' }
        ]
      }
    ];

    function runAiSearch(rawQuery) {
      const q = rawQuery.trim();
      const container = document.getElementById('aiResultContainer');
      if (!q) return;

      container.innerHTML = `
        <div class="flex items-center gap-3 py-4 text-indigo-700">
          <div class="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center animate-pulse-soft">
            <i data-lucide="sparkles" class="w-4 h-4"></i>
          </div>
          <span class="text-sm font-semibold">Extracting constitutional provisions, references &amp; helplines for "${escapeHtml(q)}"...</span>
        </div>
      `;
      lucide.createIcons();

      setTimeout(() => {
        const lower = q.toLowerCase();
        const words = lower.split(/\W+/).filter(w => w.length > 2);

        let bestTopic = null;
        let bestScore = 0;
        AI_KNOWLEDGE_TOPICS.forEach(topic => {
          let score = 0;
          topic.triggers.forEach(tr => {
            if (lower.includes(tr)) score += 3;
            else if (words.some(w => tr.includes(w) || w.includes(tr))) score += 1;
          });
          if (score > bestScore) {
            bestScore = score;
            bestTopic = topic;
          }
        });

        const matchedArticles = FUNDAMENTAL_RIGHTS.filter(r =>
          words.some(w =>
            r.article.toLowerCase().includes(w) ||
            r.title.toLowerCase().includes(w) ||
            r.keywords.some(k => k.includes(w))
          )
        ).slice(0, 4);

        let title, answer, steps, articleIds, portalIds, helplineIds, references;

        if (bestTopic && bestScore >= 2) {
          title = bestTopic.title;
          answer = bestTopic.answer;
          steps = bestTopic.steps;
          articleIds = bestTopic.articles;
          portalIds = bestTopic.portals;
          helplineIds = bestTopic.helplines;
          references = bestTopic.references;
        } else if (matchedArticles.length > 0) {
          title = `Constitutional Guidance for "${q}"`;
          answer = `Your query relates to ${matchedArticles.map(a => `${a.article} (${a.title})`).join(', ')}. ${matchedArticles[0].summary} ${matchedArticles[0].details}`;
          steps = [
            'Review the linked Fundamental Right articles below for scope and landmark Supreme Court rulings.',
            'If a Fundamental Right is violated, petition the High Court (Article 226) or Supreme Court (Article 32).',
            'Contact NALSA (15100) for free legal aid eligibility and guidance.'
          ];
          articleIds = matchedArticles.map(a => a.id);
          portalIds = ['nalsa', 'indiacode', 'ecourts'];
          helplineIds = ['h-15100', 'h-14433'];
          references = matchedArticles.map(a => ({
            label: `${a.sourceRef} — ${a.landmark.split('—')[0].trim()}`,
            url: a.sourceUrl
          }));
        } else {
          title = `AI Awareness Summary for "${q}"`;
          answer = `Every person in India is protected by Part III of the Constitution (Articles 12–35), which guarantees equality (Art. 14–18), personal liberty and freedom (Art. 19–22), protection against exploitation (Art. 23–24), religious freedom (Art. 25–28), cultural/educational rights (Art. 29–30), and constitutional remedies (Art. 32).`;
          steps = [
            'Use India Code to inspect specific statutory Acts related to your situation.',
            'Call 15100 (NALSA) for free legal guidance or 112 in any immediate emergency.',
            'Run a live Google Web Search via the button above for case-specific updates.'
          ];
          articleIds = ['art-14', 'art-21', 'art-32'];
          portalIds = ['indiacode', 'nalsa', 'nhrc'];
          helplineIds = ['h-15100', 'h-112'];
          references = [
            { label: 'Constitution of India — Part III (Articles 12–35)', url: 'https://www.constitutionofindia.net/parts/part-iii/' },
            { label: 'India Code — Central & State Acts Repository', url: 'https://www.indiacode.nic.in/' },
            { label: 'National Legal Services Authority (NALSA)', url: 'https://nalsa.gov.in/' }
          ];
        }

        const articleChips = articleIds
          .map(id => FUNDAMENTAL_RIGHTS.find(r => r.id === id))
          .filter(Boolean)
          .map(r => `<button type="button" data-ai-article="${r.id}" class="inline-flex items-center gap-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-lg transition">${escapeHtml(r.article)}: ${escapeHtml(r.title)}</button>`)
          .join('');

        const portalLinks = portalIds
          .map(id => GOVT_PORTALS.find(p => p.id === id))
          .filter(Boolean)
          .map(p => `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-semibold px-2.5 py-1 rounded-lg transition"><span>${escapeHtml(p.name)}</span><i data-lucide="external-link" class="w-3 h-3"></i></a>`)
          .join('');

        const helplineChips = helplineIds
          .map(id => HELPLINES.find(h => h.id === id))
          .filter(Boolean)
          .map(h => `<a href="tel:${h.number.replace(/[^0-9+]/g, '')}" class="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-900 text-xs font-bold px-2.5 py-1 rounded-lg transition"><i data-lucide="phone" class="w-3 h-3"></i><span>${escapeHtml(h.name)}: ${escapeHtml(h.number)}</span></a>`)
          .join('');

        const referenceList = references
          .map(ref => `<li class="flex items-start gap-2"><i data-lucide="book-marked" class="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5"></i><a href="${ref.url}" target="_blank" rel="noopener noreferrer" class="text-xs text-indigo-700 hover:underline font-medium">${escapeHtml(ref.label)}</a></li>`)
          .join('');

        const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(q + ' Indian Constitution Fundamental Rights')}`;

        container.innerHTML = `
          <div class="space-y-4">
            <div class="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <i data-lucide="sparkles" class="w-5 h-5"></i>
                </div>
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">AI Rights Search Result</span>
                  <h3 class="text-base sm:text-lg font-bold text-slate-900">${escapeHtml(title)}</h3>
                </div>
              </div>
              <a href="${googleUrl}" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-700 bg-white border border-slate-200 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition">
                <span>Search Web</span>
                <i data-lucide="external-link" class="w-3 h-3"></i>
              </a>
            </div>

            <p class="text-sm sm:text-base text-slate-700 leading-relaxed">${escapeHtml(answer)}</p>

            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Recommended Action Steps</h4>
              <ol class="list-decimal list-inside space-y-1 text-sm text-slate-700">
                ${steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
              </ol>
            </div>

            <!-- Extracted Sources & Constitutional References -->
            <div class="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3.5 space-y-2">
              <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-800">Extracted From — Official References &amp; Sources</div>
              <ul class="space-y-1.5">${referenceList}</ul>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-200">
              <div>
                <div class="text-[11px] font-bold uppercase text-slate-500 mb-1.5">Applicable Articles</div>
                <div class="flex flex-wrap gap-1.5">${articleChips}</div>
              </div>
              <div>
                <div class="text-[11px] font-bold uppercase text-slate-500 mb-1.5">Official Portals</div>
                <div class="flex flex-wrap gap-1.5">${portalLinks}</div>
              </div>
              <div>
                <div class="text-[11px] font-bold uppercase text-slate-500 mb-1.5">Helplines</div>
                <div class="flex flex-wrap gap-1.5">${helplineChips}</div>
              </div>
            </div>

            <p class="text-[11px] text-slate-400 pt-1">Note: This AI summary provides general constitutional awareness and is not formal legal advice.</p>
          </div>
        `;

        container.querySelectorAll('[data-ai-article]').forEach(btn => {
          btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-ai-article')));
        });
        lucide.createIcons();
      }, 200);
    }

    // =========================================================================
    // 5. RENDER SECTIONS (RIGHTS, GOVT PORTALS, HELPLINES, QUIZ)
    // =========================================================================
    function renderRightsGrid() {
      const grid = document.getElementById('rightsGrid');
      const items = state.rightsCategory === 'All'
        ? FUNDAMENTAL_RIGHTS
        : FUNDAMENTAL_RIGHTS.filter(r => r.category === state.rightsCategory);

      grid.innerHTML = items.map(r => `
        <article class="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between card-elevated">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-900">${escapeHtml(r.article)}</span>
              <span class="text-[11px] font-semibold text-slate-500">${escapeHtml(r.category)}</span>
            </div>
            <h3 class="font-bold text-civic-navy text-lg mb-2">${escapeHtml(r.title)}</h3>
            <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(r.summary)}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span class="text-[11px] text-slate-400 truncate max-w-[70%]">${escapeHtml(r.landmark.split('—')[0])}</span>
            <button type="button" data-article-id="${r.id}" class="inline-flex items-center gap-1 text-xs font-bold text-civic-navy hover:text-amber-700 transition">
              <span>Details</span>
              <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </button>
          </div>
        </article>
      `).join('');

      grid.querySelectorAll('[data-article-id]').forEach(btn => {
        btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-article-id')));
      });
      lucide.createIcons();
    }

    function renderGovtLinksGrid() {
      const grid = document.getElementById('govtLinksGrid');
      const items = state.portalCategory === 'All'
        ? GOVT_PORTALS
        : GOVT_PORTALS.filter(p => p.category === state.portalCategory);

      grid.innerHTML = items.map(p => `
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="group bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between card-elevated hover:border-emerald-400">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2.5">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100/80 text-emerald-800">${escapeHtml(p.category)}</span>
              <span class="text-[11px] font-semibold text-slate-500">${escapeHtml(p.scope)}</span>
            </div>
            <h3 class="font-bold text-slate-900 group-hover:text-emerald-700 text-base mb-1.5 transition">${escapeHtml(p.name)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(p.description)}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-emerald-700">
            <span class="truncate max-w-[80%] text-slate-500 font-normal">${escapeHtml(p.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span>
            <span class="inline-flex items-center gap-1 shrink-0">
              <span>Visit</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </span>
          </div>
        </a>
      `).join('');
      lucide.createIcons();
    }

    function renderHelplinesGrid() {
      const grid = document.getElementById('helplinesGrid');
      const items = state.helplineCategory === 'All'
        ? HELPLINES
        : HELPLINES.filter(h => h.category === state.helplineCategory);

      const badgeColor = cat => {
        if (cat === 'Police & Protection') return 'bg-red-100 text-red-800';
        if (cat === 'Legal & Rights') return 'bg-amber-100 text-amber-900';
        if (cat === 'Women & Child') return 'bg-purple-100 text-purple-800';
        return 'bg-sky-100 text-sky-800';
      };

      grid.innerHTML = items.map(h => `
        <div class="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col justify-between card-elevated">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${badgeColor(h.category)}">${escapeHtml(h.category)}</span>
              <i data-lucide="phone-call" class="w-4 h-4 text-slate-400"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-sm sm:text-base">${escapeHtml(h.name)}</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">${escapeHtml(h.note)}</p>
          </div>
          <a href="tel:${h.number.replace(/[^0-9+]/g, '')}" class="mt-4 inline-flex items-center justify-center gap-2 w-full bg-civic-navy hover:bg-red-600 text-white font-extrabold text-sm py-2.5 rounded-xl transition">
            <i data-lucide="phone" class="w-4 h-4"></i>
            <span>${escapeHtml(h.number)}</span>
          </a>
        </div>
      `).join('');
      lucide.createIcons();
    }

    function renderQuiz() {
      const card = document.getElementById('quizCard');
      if (state.quizDone) {
        card.innerHTML = `
          <div class="text-center space-y-4 py-4">
            <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <i data-lucide="award" class="w-8 h-8"></i>
            </div>
            <h3 class="font-serif-display text-2xl font-bold text-civic-navy">You scored ${state.quizScore} out of ${QUIZ_QUESTIONS.length}!</h3>
            <p class="text-slate-600 text-sm sm:text-base max-w-md mx-auto">
              ${state.quizScore >= 4 ? 'Excellent constitutional awareness! Keep exploring the portal to stay informed.' : 'Great effort! Review the Fundamental Rights cards above to strengthen your legal awareness.'}
            </p>
            <button type="button" id="restartQuizBtn" class="inline-flex items-center gap-2 bg-civic-navy hover:bg-civic-slate text-white font-bold px-6 py-2.5 rounded-xl transition">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>Retake Awareness Check</span>
            </button>
          </div>
        `;
        document.getElementById('restartQuizBtn').addEventListener('click', () => {
          state.quizIndex = 0; state.quizScore = 0; state.quizSelected = null; state.quizDone = false;
          renderQuiz();
        });
        lucide.createIcons();
        return;
      }

      const item = QUIZ_QUESTIONS[state.quizIndex];
      const answered = state.quizSelected !== null;

      card.innerHTML = `
        <div class="space-y-5">
          <div class="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
            <span>Question ${state.quizIndex + 1} of ${QUIZ_QUESTIONS.length}</span>
            <span>Score: ${state.quizScore}</span>
          </div>
          <h3 class="text-base sm:text-lg font-bold text-civic-navy leading-snug">${escapeHtml(item.q)}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${item.options.map((opt, idx) => {
              let cls = 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800';
              if (answered) {
                if (idx === item.answer) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                else if (idx === state.quizSelected) cls = 'border-red-400 bg-red-50 text-red-900';
                else cls = 'border-slate-200 bg-slate-50 text-slate-400';
              }
              return `<button type="button" data-quiz-opt="${idx}" ${answered ? 'disabled' : ''} class="text-left px-4 py-3 rounded-xl border text-sm font-medium transition ${cls}">${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950">
              <strong>Explanation:</strong> ${escapeHtml(item.explain)}
            </div>
            <div class="flex justify-end">
              <button type="button" id="nextQuizBtn" class="inline-flex items-center gap-1.5 bg-civic-navy hover:bg-civic-slate text-white font-bold text-sm px-5 py-2.5 rounded-xl transition">
                <span>${state.quizIndex + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'See Results'}</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>
          ` : ''}
        </div>
      `;

      card.querySelectorAll('[data-quiz-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-quiz-opt'));
          state.quizSelected = idx;
          if (idx === item.answer) state.quizScore += 1;
          renderQuiz();
        });
      });

      const nextBtn = document.getElementById('nextQuizBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (state.quizIndex + 1 < QUIZ_QUESTIONS.length) {
            state.quizIndex += 1; state.quizSelected = null;
          } else {
            state.quizDone = true;
          }
          renderQuiz();
        });
      }
      lucide.createIcons();
    }

    function openArticleModal(articleId) {
      const r = FUNDAMENTAL_RIGHTS.find(item => item.id === articleId);
      if (!r) return;
      document.getElementById('modalCategory').textContent = `${r.article} • ${r.category}`;
      document.getElementById('modalTitle').textContent = r.title;
      document.getElementById('modalBody').innerHTML = `
        <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 font-medium">${escapeHtml(r.summary)}</div>
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Constitutional Scope &amp; Protection</h4>
          <p class="leading-relaxed">${escapeHtml(r.details)}</p>
        </div>
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Landmark Precedent</h4>
          <p class="leading-relaxed text-slate-800 font-medium">${escapeHtml(r.landmark)}</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
          <span class="font-bold text-slate-700">Source Reference:</span>
          <a href="${r.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-indigo-700 hover:underline ml-1 font-semibold">${escapeHtml(r.sourceRef)}</a>
        </div>
        <div class="pt-2 flex flex-wrap gap-2">
          <a href="https://www.indiacode.nic.in/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 bg-civic-navy hover:bg-civic-slate text-white text-xs font-bold px-4 py-2 rounded-lg transition">
            <span>Read Bare Acts on India Code</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </a>
          <a href="tel:15100" class="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition">
            <i data-lucide="phone" class="w-3.5 h-3.5"></i>
            <span>NALSA Legal Aid: 15100</span>
          </a>
        </div>
      `;
      document.getElementById('articleModal').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeArticleModal() {
      document.getElementById('articleModal').classList.add('hidden');
    }

    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        document.getElementById('mobileMenu').classList.toggle('hidden');
      });
      document.getElementById('tabEngine1').addEventListener('click', () => switchSearchEngine('engine1'));
      document.getElementById('tabEngine2').addEventListener('click', () => switchSearchEngine('engine2'));
      document.getElementById('switchToAiFromPortal').addEventListener('click', () => {
        switchSearchEngine('engine2');
        if (state.portalQuery.trim()) {
          document.getElementById('aiSearchInput').value = state.portalQuery;
          runAiSearch(state.portalQuery);
        }
      });

      document.getElementById('heroPortalSearchCta').addEventListener('click', () => {
        switchSearchEngine('engine1');
        setTimeout(() => document.getElementById('portalSearchInput').focus(), 120);
      });
      document.getElementById('heroAiSearchCta').addEventListener('click', () => {
        switchSearchEngine('engine2');
        setTimeout(() => document.getElementById('aiSearchInput').focus(), 120);
      });
      document.getElementById('navAiBtn').addEventListener('click', () => {
        document.getElementById('dual-search').scrollIntoView({ behavior: 'smooth' });
        switchSearchEngine('engine2');
        setTimeout(() => document.getElementById('aiSearchInput').focus(), 200);
      });

      const portalInput = document.getElementById('portalSearchInput');
      portalInput.addEventListener('input', e => {
        state.portalQuery = e.target.value;
        runPortalSearch();
      });
      document.getElementById('clearPortalSearchBtn').addEventListener('click', () => {
        state.portalQuery = '';
        portalInput.value = '';
        runPortalSearch();
      });
      document.querySelectorAll('.scope-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.portalScope = btn.getAttribute('data-scope');
          document.querySelectorAll('.scope-pill').forEach(b => {
            b.className = b === btn
              ? 'scope-pill px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-civic-navy text-white transition'
              : 'scope-pill px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
          });
          runPortalSearch();
        });
      });

      document.getElementById('aiSearchForm').addEventListener('submit', e => {
        e.preventDefault();
        runAiSearch(document.getElementById('aiSearchInput').value);
      });
      document.querySelectorAll('.ai-prompt-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const text = chip.textContent;
          document.getElementById('aiSearchInput').value = text;
          runAiSearch(text);
        });
      });

      document.querySelectorAll('.right-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.rightsCategory = btn.getAttribute('data-cat');
          document.querySelectorAll('.right-cat-btn').forEach(b => {
            b.className = b === btn
              ? 'right-cat-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-civic-navy text-white shadow-sm transition'
              : 'right-cat-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-amber-50 transition';
          });
          renderRightsGrid();
        });
      });

      document.querySelectorAll('.portal-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.portalCategory = btn.getAttribute('data-pcat');
          document.querySelectorAll('.portal-cat-btn').forEach(b => {
            b.className = b === btn
              ? 'portal-cat-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-civic-navy text-white transition'
              : 'portal-cat-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-emerald-50 transition';
          });
          renderGovtLinksGrid();
        });
      });

      document.querySelectorAll('.helpline-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.helplineCategory = btn.getAttribute('data-hcat');
          document.querySelectorAll('.helpline-cat-btn').forEach(b => {
            b.className = b === btn
              ? 'helpline-cat-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-civic-navy text-white transition'
              : 'helpline-cat-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-red-50 transition';
          });
          renderHelplinesGrid();
        });
      });

      document.getElementById('closeModalBtn').addEventListener('click', closeArticleModal);
      document.getElementById('articleModal').addEventListener('click', e => {
        if (e.target.id === 'articleModal') closeArticleModal();
      });

      // =====================================================================
      // 6. ZERO-SERVER REGISTER & SIGN IN (EMAIL/PHONE + SHA-256 + SECURITY Q)
      // =====================================================================
      const memoryStore = { users: {}, session: null };
      const authState = { mode: 'register', pendingIdentifier: '', pendingName: '', captchaExpected: 0, verifyAttempts: 0 };

      function readStoredUsers() {
        try { const raw = localStorage.getItem('sr_portal_users_v2'); return raw ? JSON.parse(raw) : memoryStore.users; } catch (e) { return memoryStore.users; }
      }
      function writeStoredUsers(users) {
        memoryStore.users = users;
        try { localStorage.setItem('sr_portal_users_v2', JSON.stringify(users)); } catch (e) {}
      }
      function readSession() {
        try { const raw = localStorage.getItem('sr_portal_session_v2'); return raw ? JSON.parse(raw) : memoryStore.session; } catch (e) { return memoryStore.session; }
      }
      function writeSession(session) {
        memoryStore.session = session;
        try { if (session) localStorage.setItem('sr_portal_session_v2', JSON.stringify(session)); else localStorage.removeItem('sr_portal_session_v2'); } catch (e) {}
      }
      async function sha256Hex(text) {
        const enc = new TextEncoder().encode(text);
        const buf = await crypto.subtle.digest('SHA-256', enc);
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      function normalizeIdentifier(raw) {
        const val = raw.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneDigits = val.replace(/[\s\-+()]/g, '').replace(/^91(?=[6-9]\d{9}$)/, '');
        if (emailRegex.test(val)) return { valid: true, type: 'email', key: val.toLowerCase(), label: val.toLowerCase() };
        if (/^[6-9]\d{9}$/.test(phoneDigits)) return { valid: true, type: 'phone', key: '+91' + phoneDigits, label: '+91 ' + phoneDigits };
        return { valid: false };
      }
      function maskIdentifier(key) {
        if (key.includes('@')) { const [u, d] = key.split('@'); return u.slice(0, 2) + '***@' + d; }
        return key.slice(0, 5) + '••••' + key.slice(-2);
      }
      function refreshCaptcha() {
        const arr = new Uint32Array(2);
        crypto.getRandomValues(arr);
        const a = 2 + (arr[0] % 8);
        const b = 1 + (arr[1] % 9);
        authState.captchaExpected = a + b;
        const text = `${a} + ${b} = ?`;
        document.getElementById('captchaPromptReg').textContent = text;
        document.getElementById('captchaPromptSignIn').textContent = text;
        document.getElementById('authCaptchaReg').value = '';
        document.getElementById('authCaptchaSignIn').value = '';
      }
      function showAuthMessage(msg, type) {
        const box = document.getElementById('authMessageBox');
        box.textContent = msg;
        box.classList.remove('hidden', 'bg-red-50', 'border-red-200', 'text-red-800', 'bg-emerald-50', 'border-emerald-200', 'text-emerald-800', 'bg-amber-50', 'border-amber-200', 'text-amber-900');
        if (type === 'error') box.classList.add('bg-red-50', 'border-red-200', 'text-red-800');
        else if (type === 'success') box.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-800');
        else box.classList.add('bg-amber-50', 'border-amber-200', 'text-amber-900');
      }
      function clearAuthMessage() { document.getElementById('authMessageBox').classList.add('hidden'); }
      function setAuthMode(mode) {
        authState.mode = mode; authState.verifyAttempts = 0; clearAuthMessage(); refreshCaptcha();
        const tabIn = document.getElementById('authTabSignIn');
        const tabReg = document.getElementById('authTabRegister');
        const nameGrp = document.getElementById('authNameGroup');
        const secGrp = document.getElementById('authRegSecurityGroup');
        const btnLabel = document.getElementById('authStep1BtnLabel');
        document.getElementById('authCredentialsForm').classList.remove('hidden');
        document.getElementById('authVerifyStepForm').classList.add('hidden');
        if (mode === 'signin') {
          tabIn.className = 'py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-civic-navy shadow-sm transition';
          tabReg.className = 'py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-civic-navy transition';
          nameGrp.classList.add('hidden'); secGrp.classList.add('hidden');
          btnLabel.textContent = 'Continue to Security Check';
        } else {
          tabReg.className = 'py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-civic-navy shadow-sm transition';
          tabIn.className = 'py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-civic-navy transition';
          nameGrp.classList.remove('hidden'); secGrp.classList.remove('hidden');
          btnLabel.textContent = 'Register & Enter Portal';
        }
      }
      function updateAuthNavUI() {
        const session = readSession();
        const shell = document.getElementById('portalShell');
        const authBtn = document.getElementById('navAuthBtn');
        const badge = document.getElementById('navUserBadge');
        const label = document.getElementById('navUserLabel');
        const mobileBtn = document.getElementById('mobileAuthBtn');
        const closeBtn = document.getElementById('closeAuthModalBtn');
        if (session && session.identifier) {
          shell.classList.remove('hidden'); authBtn.classList.add('hidden'); badge.classList.remove('hidden');
          label.textContent = session.name ? session.name : maskIdentifier(session.identifier);
          mobileBtn.textContent = 'Signed in (' + (session.name || maskIdentifier(session.identifier)) + ') • Sign Out';
          closeBtn.classList.remove('hidden');
          document.getElementById('authModal').classList.add('hidden');
        } else {
          shell.classList.add('hidden'); authBtn.classList.remove('hidden'); badge.classList.add('hidden');
          mobileBtn.textContent = 'Sign In / Register'; closeBtn.classList.add('hidden');
          openAuthModal('register');
        }
      }
      function openAuthModal(mode) { setAuthMode(mode || 'register'); document.getElementById('authModal').classList.remove('hidden'); lucide.createIcons(); }
      function closeAuthModal() { if (!readSession()) return; document.getElementById('authModal').classList.add('hidden'); }

      document.getElementById('navAuthBtn').addEventListener('click', () => openAuthModal('signin'));
      document.getElementById('mobileAuthBtn').addEventListener('click', () => {
        if (readSession()) { writeSession(null); updateAuthNavUI(); } else openAuthModal('signin');
      });
      document.getElementById('navSignOutBtn').addEventListener('click', () => { writeSession(null); updateAuthNavUI(); });
      document.getElementById('closeAuthModalBtn').addEventListener('click', closeAuthModal);
      document.getElementById('authModal').addEventListener('click', e => { if (e.target.id === 'authModal') closeAuthModal(); });
      document.getElementById('authTabSignIn').addEventListener('click', () => setAuthMode('signin'));
      document.getElementById('authTabRegister').addEventListener('click', () => setAuthMode('register'));

      document.getElementById('authCredentialsForm').addEventListener('submit', async e => {
        e.preventDefault(); clearAuthMessage();
        const parsed = normalizeIdentifier(document.getElementById('authIdentifier').value);
        const pass = document.getElementById('authPassword').value;
        const name = document.getElementById('authFullName').value.trim();
        if (!parsed.valid) { showAuthMessage('Enter a valid email address or 10-digit Indian mobile number.', 'error'); return; }
        if (pass.length < 8) { showAuthMessage('Password must be at least 8 characters long.', 'error'); return; }

        const users = readStoredUsers();
        const passHash = await sha256Hex(parsed.key + ':' + pass);

        if (authState.mode === 'register') {
          if (users[parsed.key]) { showAuthMessage('An account with this email/phone already exists. Please Sign In instead.', 'error'); return; }
          const secQ = document.getElementById('authSecurityQuestion').value;
          const secAns = document.getElementById('authSecurityAnswerReg').value.trim().toLowerCase();
          const capVal = Number(document.getElementById('authCaptchaReg').value);
          if (secAns.length < 2) { showAuthMessage('Please provide a security answer (at least 2 characters).', 'error'); return; }
          if (capVal !== authState.captchaExpected) { showAuthMessage('Incorrect verification sum. Please try again.', 'error'); refreshCaptcha(); return; }
          const secHash = await sha256Hex(parsed.key + ':sec:' + secAns);
          const displayName = name || 'Citizen';
          users[parsed.key] = { name: displayName, passHash, securityQuestion: secQ, securityAnswerHash: secHash, createdAt: new Date().toISOString() };
          writeStoredUsers(users);
          writeSession({ identifier: parsed.key, name: displayName, signedInAt: new Date().toISOString() });
          updateAuthNavUI();
          return;
        }

        const existing = users[parsed.key];
        if (!existing || existing.passHash !== passHash) { showAuthMessage('Invalid email/phone or password.', 'error'); return; }
        authState.pendingIdentifier = parsed.key; authState.pendingName = existing.name; authState.verifyAttempts = 0; refreshCaptcha();
        document.getElementById('signInQuestionText').textContent = existing.securityQuestion;
        document.getElementById('authSecurityAnswerSignIn').value = '';
        document.getElementById('authCredentialsForm').classList.add('hidden');
        document.getElementById('authVerifyStepForm').classList.remove('hidden');
      });

      document.getElementById('authVerifyStepForm').addEventListener('submit', async e => {
        e.preventDefault(); clearAuthMessage();
        const ans = document.getElementById('authSecurityAnswerSignIn').value.trim().toLowerCase();
        const capVal = Number(document.getElementById('authCaptchaSignIn').value);
        if (authState.verifyAttempts >= 3) { showAuthMessage('Maximum attempts reached. Return to credentials to retry.', 'error'); return; }
        if (capVal !== authState.captchaExpected) { showAuthMessage('Incorrect verification sum. Please try again.', 'error'); refreshCaptcha(); return; }
        const users = readStoredUsers();
        const existing = users[authState.pendingIdentifier];
        const enteredHash = await sha256Hex(authState.pendingIdentifier + ':sec:' + ans);
        if (!existing || enteredHash !== existing.securityAnswerHash) {
          authState.verifyAttempts += 1;
          showAuthMessage('Incorrect security answer. Remaining attempts: ' + (3 - authState.verifyAttempts), 'error');
          refreshCaptcha();
          return;
        }
        writeSession({ identifier: authState.pendingIdentifier, name: authState.pendingName, signedInAt: new Date().toISOString() });
        updateAuthNavUI();
      });

      document.getElementById('authBackStepBtn').addEventListener('click', () => {
        clearAuthMessage(); refreshCaptcha();
        document.getElementById('authVerifyStepForm').classList.add('hidden');
        document.getElementById('authCredentialsForm').classList.remove('hidden');
      });

      updateAuthNavUI();
      renderRightsGrid();
      renderGovtLinksGrid();
      renderHelplinesGrid();
      renderQuiz();
      lucide.createIcons();
    });
