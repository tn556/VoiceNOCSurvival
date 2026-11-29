% Dynamic facts asserted per evaluation:
:- dynamic([
  fault/1, service/1, line/1, equip/1,
  line_data_check/1, line_data_normal/1,
  sys_data_check/1, sys_data_normal/1,
  tos/1, sys_test/1, mdf_test/1,
  remote/1, order/1, field_suspect/1,
  config_issue_suspected/1
]).

recommend('Switch to SIP / Trunk / SBC Triage', 'rule_sip_redirect', 'High') :-
  fault('SIP 503').

recommend('Escalate to Provisioning / Order Management', 'rule_provisioning_order', 'Medium') :-
  order('Yes'),
  (line_data_normal('No') ; sys_data_normal('No')).

recommend('Escalate to Service Desk / Configuration & Translation', 'rule_config_translation', 'Medium') :-
  (line_data_normal('No') ; sys_data_normal('No') ; fault('NUT') ; config_issue_suspected('Yes')).

recommend('Escalate to Field / Outside-Plant Maintenance', 'rule_field_outside_plant', 'High') :-
  field_suspect('Yes'),
  line_data_normal('Yes'),
  sys_data_normal('Yes'),
  mdf_test('Not done').

recommend('Escalate for MDF / Physical Cross-Connect Check', 'rule_mdf_physical', 'High') :-
  (fault('NDT') ; fault('Jumper Disconnection')),
  line_data_normal('Yes'),
  sys_data_normal('Yes'),
  mdf_test('Not done'),
  remote('No').

recommend('Escalate to Exchange / System Maintenance Check', 'rule_sys_test_abnormal', 'Medium') :-
  sys_test('Not OK').

recommend('Continue Structured Triage & Clarify Evidence', 'rule_triage_clarify', 'Low').
