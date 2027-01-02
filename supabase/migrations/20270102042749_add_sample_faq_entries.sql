insert into public.faq_entries (question, answer, is_published)
select sample.question, sample.answer, true
from (
  values
    (
      'What topics does the course cover?',
      'The fictional course introduces generative AI, large language models, prompt design, retrieval augmented generation, and responsible AI practices.'
    ),
    (
      'Is the course self-paced?',
      'Yes. You can work through the lessons at your own pace and return to the materials during your access period.'
    ),
    (
      'Do I need to pay for AI tools?',
      'The example lessons use free or open tools where possible. Some optional third-party tools may have their own plans or usage limits.'
    ),
    (
      'Are there hands-on projects?',
      'Yes. The sample course includes guided exercises where you build small AI applications and practice evaluating their responses.'
    ),
    (
      'Will I receive a certificate?',
      'In this fictional course example, learners who complete the lessons and final project can download a certificate of completion.'
    ),
    (
      'Can I access the lessons on a phone or tablet?',
      'Lessons can be read on a phone or tablet. A laptop or desktop is recommended for coding exercises.'
    ),
    (
      'How can I get help with an exercise?',
      'You can post questions in the course discussion area. The fictional support team usually responds within two business days.'
    ),
    (
      'Can I download the course notes?',
      'Yes. The sample course provides downloadable notes and exercise instructions alongside the lessons.'
    )
) as sample(question, answer)
where not exists (
  select 1
  from public.faq_entries existing
  where existing.question = sample.question
);
