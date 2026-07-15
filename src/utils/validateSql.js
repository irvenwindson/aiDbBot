function isSafeSql(query) {
  const normalized = query.trim().toLowerCase();
  const forbiddenStatements = [
    'insert ',
    'update ',
    'delete ',
    'drop ',
    'alter ',
    'truncate ',
    'exec ',
    'execute ',
    'create '
  ];

  return !forbiddenStatements.some((keyword) => normalized.startsWith(keyword));
}

module.exports = { isSafeSql };
